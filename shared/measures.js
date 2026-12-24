import { unitGrams } from './catalog.js';

// Compares what a recipe asks for with what is in the pot.

const FRACTIONS = { '½': 0.5, '¼': 0.25, '¾': 0.75 };
const NUMBER = '\\d+\\s+\\d/\\d|\\d/\\d|\\d+(?:[.,]\\d+)?\\s?[½¼¾]?|[½¼¾]';
const AMOUNT = new RegExp(`^(?:(\\d+)\\s*x\\s*)?(${NUMBER})(?:\\s*(?:-|–|to)\\s*(${NUMBER}))?\\s*(.*)$`, 'isu');
const WEIGHTS = { g: 1, gram: 1, grams: 1, gr: 1, kg: 1000, oz: 28, ounces: 28, ounce: 28, lb: 454, lbs: 454, pound: 454, pounds: 454 };

// "2 large, finely chopped" is a number of tomatoes. "2 cups" or "1 large tin" is not.
const COUNTED = new Set(
  'small medium large big whole ripe fresh new waxy free range thin thick yolk yolks chopped sliced diced beaten grated mashed peeled halved quartered separated seperated skinned cored deseeded finely thinly roughly coarsely cut in into chunks pieces wedges slices and'.split(' '),
);
const ADDS_MORE = /\+|\b(?:plus|extra|more)\b/;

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
const isUnitOf = (word, { unit }) => word?.replace(/s$/, '') === unit;

// Grams of a food that a recipe asks for. Null when the measure does not tell.
export function neededGrams(measure, food) {
  const match = measure.trim().toLowerCase().match(AMOUNT);
  if (!match) return null;
  const [, times = 1, low, high, rest] = match;
  const amount = Number(times) * toNumber(high ?? low);
  if (!(amount > 0) || ADDS_MORE.test(rest)) return null;
  const words = rest.match(/[\p{L}\d]+/gu) ?? [];
  if (isUnitOf(words[0], food)) return amount * unitGrams(food);
  // Recipes weigh rice raw, the fridge holds it cooked.
  if (food.kind === 'rice') return null;
  if (Object.hasOwn(WEIGHTS, words[0] ?? '')) return amount * WEIGHTS[words[0]];
  return food.unit === 'piece' && words.every((w) => COUNTED.has(w)) ? amount * unitGrams(food) : null;
}

// Compares one kind of food: grams in the pot, and grams needed or null when it cannot be told.
export function compareFood(kind, ingredients, foods) {
  const mine = foods.filter((f) => f.kind === kind);
  const have = mine.reduce((sum, f) => sum + f.amount * unitGrams(f), 0);
  const needs = ingredients.filter((i) => i.kind === kind).map((i) => neededGrams(i.measure, mine[0]));
  // Slices and loaves of the same bread cannot be counted together.
  const unclear = needs.includes(null) || mine.some((f) => f.unit !== mine[0].unit);
  return { have, need: unclear ? null : needs.reduce((sum, n) => sum + n, 0) };
}
