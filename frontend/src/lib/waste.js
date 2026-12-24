import { unitGrams } from './catalog.js';

const FRACTIONS = { '½': 0.5, '¼': 0.25, '¾': 0.75 };
const NUMBER = '\\d+\\s+\\d/\\d|\\d/\\d|\\d+(?:[.,]\\d+)?\\s?[½¼¾]?|[½¼¾]';
const AMOUNT = new RegExp(`^(?:(\\d+)\\s*x\\s*)?(${NUMBER})(?:\\s*(?:-|–|to)\\s*(${NUMBER}))?\\s*(\\p{L}*)`, 'iu');
const WEIGHTS = { g: 1, gram: 1, grams: 1, gr: 1, kg: 1000, oz: 28, ounces: 28, ounce: 28, lb: 454, lbs: 454, pound: 454, pounds: 454 };
// "2 cups" or "1 tin" is not a number of tomatoes.
const NOT_A_COUNT = /^(?:cups?|c|tbsp?s?|tbls?p?s?|tsps?|tablespoons?|teaspoons?|cans?|tins?|jars?|pinch|handfuls?|bunch|packs?|packets?|slices?|cloves?|ml|l|cl|dl|litres?|liters?|pints?|qt|quarts?|bags?|box|dash|knob|sticks?|parts?|x)$/i;

const toNumber = (text) =>
  text
    .replace(',', '.')
    .replace(/[½¼¾]/g, (f) => ` ${FRACTIONS[f]}`)
    .trim()
    .split(/\s+/)
    .reduce((sum, part) => {
      const [top, bottom] = part.split('/').map(Number);
      return sum + (bottom ? top / bottom : top);
    }, 0);

// "1 bowl" of a food kept in bowls, as AI recipes say it.
const isUnitOf = (word, { unit }) => word.toLowerCase().replace(/s$/, '') === unit;

// Grams of a food that a recipe asks for. Null when the measure does not tell.
export function neededGrams(measure, food) {
  const match = measure.trim().match(AMOUNT);
  if (!match) return null;
  const [, times = 1, low, high, word] = match;
  const amount = Number(times) * toNumber(high ?? low);
  if (!(amount > 0)) return null;
  if (isUnitOf(word, food)) return amount * unitGrams(food);
  // Recipes weigh rice raw, the fridge holds it cooked.
  if (food.kind === 'rice') return null;
  const weight = WEIGHTS[word.toLowerCase()];
  if (weight) return amount * weight;
  return food.unit === 'piece' && !NOT_A_COUNT.test(word) ? amount * unitGrams(food) : null;
}

// Food saved by a recipe: what it uses of each food in the pot, never more than there is.
export function wasteSaved(recipe, foods) {
  const saved = recipe.uses.map((kind) => {
    const mine = foods.filter((f) => f.kind === kind);
    if (mine.length === 0) return 0;
    const have = mine.reduce((sum, f) => sum + f.amount * unitGrams(f), 0);
    const needs = recipe.ingredients.filter((i) => i.kind === kind).map((i) => neededGrams(i.measure, mine[0]));
    if (needs.includes(null)) return have;
    return Math.min(have, needs.reduce((sum, n) => sum + n, 0));
  });
  return Math.round(saved.reduce((sum, n) => sum + n, 0));
}
