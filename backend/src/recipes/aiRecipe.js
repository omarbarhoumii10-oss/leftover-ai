import { strangeFoods } from './foodWords.js';
import { score } from './search.js';

export const AI_BASICS = ['water', 'salt', 'pepper', 'oil', 'garlic', 'butter', 'flour', 'sugar'];

// How the finished dish looks, for the drawing of the plate.
export const LOOKS = ['skillet', 'scramble', 'omelette', 'toast', 'soup', 'pasta', 'salad'];
export const EGG_STYLES = ['none', 'fried', 'scrambled', 'boiled'];

const MIN_STEPS = 3;
const MAX_STEPS = 12;
const MAX_MINUTES = 240;
const MAX_TEXT = 900;

const isText = (value, max = MAX_TEXT) => typeof value === 'string' && value.trim() !== '' && value.length <= max;

// Gemini follows the schema, but the schema cannot say everything. Returns what is wrong, or null.
function findProblem(answer, foods) {
  const { name, ingredients, basics, steps } = answer;
  if (!isText(name, 100)) return 'no name';
  if (!Array.isArray(ingredients) || ingredients.length === 0) return 'no ingredients';
  if (!Array.isArray(basics) || !basics.every((b) => AI_BASICS.includes(b?.name) && isText(b.quantity, 80))) {
    return 'unknown basic';
  }
  const used = new Set();
  for (const item of ingredients) {
    const food = foods.find((f) => f.key === item?.key);
    if (!food) return 'ingredient not in the pot';
    if (used.has(food.key)) return 'ingredient listed twice';
    if (!(item.amount > 0 && item.amount <= food.amount)) return 'more food than there is';
    used.add(food.key);
  }
  if (foods.some((f) => f.daysLeft <= 1 && !used.has(f.key))) return 'urgent food left out';

  if (!Array.isArray(steps) || steps.length < MIN_STEPS || steps.length > MAX_STEPS) return 'wrong number of steps';
  const cooked = new Set();
  for (const step of steps) {
    if (!isText(step?.title, 100) || !isText(step.text) || !isText(step.doneWhen)) return 'empty step';
    if (!Number.isInteger(step.minutes) || step.minutes < 1 || step.minutes > MAX_MINUTES) return 'impossible time';
    if (!Array.isArray(step.uses) || !step.uses.every((key) => used.has(key))) return 'step with an unlisted food';
    step.uses.forEach((key) => cooked.add(key));
  }
  if (cooked.size !== used.size) return 'food missing from the steps';

  // The lists can be right and the text still ask for cream.
  const words = [name, ...basics.map((b) => b.quantity), ...steps.flatMap((s) => [s.title, s.text, s.doneWhen])];
  const strange = strangeFoods(words.join('\n'), foods.filter((f) => used.has(f.key)));
  return strange.length === 0 ? null : `needs shopping (${strange.join(', ')})`;
}

// 0.5 reads "1/2", 1.5 reads "1 1/2".
function inWords(amount) {
  const whole = Math.floor(amount);
  if (amount - whole !== 0.5) return String(Math.round(amount * 100) / 100);
  return whole ? `${whole} 1/2` : '1/2';
}

const measure = ({ unit }, amount) =>
  unit === 'piece' ? inWords(amount) : `${inWords(amount)} ${unit}${amount > 1 ? 's' : ''}`;

// Turns the answer of Gemini into the same format as the recipes of TheMealDB.
export function readAiRecipe(json, foods) {
  let answer;
  try {
    answer = JSON.parse(json);
  } catch {
    return { problem: 'not JSON' };
  }
  if (answer === null || typeof answer !== 'object') return { problem: 'not an object' };
  if (Array.isArray(answer.notFood) && answer.notFood.length > 0) return { notFood: true };
  const problem = findProblem(answer, foods);
  if (problem) return { problem };

  const byKey = new Map(foods.map((f) => [f.key, f]));
  const kinds = (keys) => [...new Set(keys.map((key) => byKey.get(key).kind))];
  const uses = kinds(answer.ingredients.map((i) => i.key));
  const steps = answer.steps.map((step) => ({
    title: step.title.trim(),
    text: step.text.trim(),
    doneWhen: step.doneWhen.trim(),
    uses: kinds(step.uses),
    minutes: step.minutes,
    estimated: true,
  }));
  return {
    recipe: {
      id: 'ai',
      name: answer.name.trim(),
      source: 'Gemini',
      url: null,
      ...score(foods, new Set(uses)),
      uses,
      missing: 0,
      noShopping: true,
      ingredients: [
        ...answer.ingredients.map(({ key, amount }) => {
          const food = byKey.get(key);
          return { name: food.name, measure: measure(food, amount), kind: food.kind, basic: false, enough: true };
        }),
        ...answer.basics.map(({ name, quantity }) => ({
          name: name[0].toUpperCase() + name.slice(1),
          measure: quantity.trim(),
          kind: null,
          basic: true,
        })),
      ],
      steps,
      minutes: steps.reduce((sum, s) => sum + s.minutes, 0),
      // Only a drawing: a strange value is no reason to refuse a good recipe.
      look: LOOKS.includes(answer.look) ? answer.look : null,
      eggs: EGG_STYLES.includes(answer.eggs) ? answer.eggs : null,
      estimated: true,
    },
  };
}
