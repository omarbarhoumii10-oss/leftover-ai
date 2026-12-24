import { compareFood } from '../../../shared/measures.js';
import { isBasic, searchNames } from './foods.js';
import { readSteps } from './steps.js';

const MAX_RECIPES = 5;

export const urgencyPoints = (daysLeft) => {
  if (daysLeft <= 0) return 5;
  if (daysLeft === 1) return 4;
  if (daysLeft <= 3) return 3;
  return daysLeft <= 7 ? 2 : 1;
};

const sum = (numbers) => numbers.reduce((total, n) => total + n, 0);

export function score(foods, usedKinds) {
  const points = foods.filter((f) => usedKinds.has(f.kind)).map((f) => urgencyPoints(f.daysLeft));
  return {
    // Food to eat today or tomorrow counts before everything else.
    urgent: sum(points.filter((p) => p >= 4)),
    priority: sum(points) / sum(foods.map((f) => urgencyPoints(f.daysLeft))),
  };
}

const byScore = (a, b) => b.urgent - a.urgent || b.priority - a.priority;

// Quick check, before reading the whole recipe.
function usesOneOf(meal, kindOf) {
  for (let i = 1; i <= 20; i += 1) {
    if (kindOf.has(meal[`strIngredient${i}`]?.trim().toLowerCase())) return true;
  }
  return false;
}

function readIngredients(meal, kindOf) {
  const ingredients = [];
  for (let i = 1; i <= 20; i += 1) {
    const name = meal[`strIngredient${i}`]?.trim();
    if (!name) continue;
    const kind = kindOf.get(name.toLowerCase()) ?? null;
    ingredients.push({
      name,
      measure: meal[`strMeasure${i}`]?.trim() ?? '',
      kind,
      basic: kind === null && isBasic(name),
    });
  }
  return ingredients;
}

function readMeal(meal, foods, kindOf) {
  const ingredients = readIngredients(meal, kindOf);
  const used = new Set(ingredients.map((i) => i.kind).filter(Boolean));
  // Is there enough in the pot? Null when the measures cannot be compared.
  for (const kind of used) {
    const { have, need } = compareFood(kind, ingredients, foods);
    for (const i of ingredients) if (i.kind === kind) i.enough = need === null ? null : have >= need;
  }
  const name = meal.strMeal.trim();
  return {
    id: meal.idMeal,
    name: name[0].toUpperCase() + name.slice(1),
    source: 'TheMealDB',
    url: `https://www.themealdb.com/meal/${encodeURIComponent(meal.idMeal)}`,
    ...score(foods, used),
    uses: [...used],
    missing: ingredients.filter((i) => !i.kind && !i.basic).length,
    // A promise to the player: true only when it is certain.
    noShopping: ingredients.every((i) => i.basic || i.enough === true),
    ingredients,
    instructions: meal.strInstructions,
  };
}

function withSteps({ instructions, ...recipe }) {
  const steps = readSteps(instructions);
  return {
    ...recipe,
    steps,
    minutes: sum(steps.map((s) => s.minutes)),
    estimated: steps.some((s) => s.estimated),
  };
}

// Finds recipes that use the foods, the ones that save the most urgent food first.
// `foods` items carry kind, name, amount, unit and daysLeft. With `noShopping`, keeps only the recipes that
// the pot and the basics can make, and tells how many others were hidden.
export async function searchRecipes(foods, mealdb, { noShopping = false } = {}) {
  const kindOf = new Map();
  for (const food of foods) for (const name of searchNames(food)) kindOf.set(name.toLowerCase(), food.kind);

  const found = (await mealdb.meals())
    .filter((meal) => usesOneOf(meal, kindOf) && meal.strInstructions?.trim())
    .map((meal) => readMeal(meal, foods, kindOf));
  const kept = noShopping ? found.filter((recipe) => recipe.noShopping) : found;
  const recipes = kept
    .sort((a, b) => byScore(a, b) || a.missing - b.missing || a.id - b.id)
    .slice(0, MAX_RECIPES)
    .map(withSteps);
  return { recipes, hidden: found.length - kept.length };
}
