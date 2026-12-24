import { expect, test } from 'vitest';
import { neededGrams, wasteSaved } from './waste.js';

const tomato = { kind: 'tomato', amount: 2, unit: 'piece' };
const egg = { kind: 'eggs', amount: 2, unit: 'piece' };

test.each([
  ['4', 480],
  ['1 large', 120],
  ['1/2 chopped', 60],
  ['1 ½', 180],
  ['2-3', 360],
  ['800g', 800],
  ['2 x 400g', 800],
  ['1 kg', 1000],
  ['2 cups', null],
  ['1 tin', null],
  ['Chopped', null],
  ['', null],
])('"%s" of tomatoes is %s g', (measure, grams) => expect(neededGrams(measure, tomato)).toBe(grams));

const recipe = (...ingredients) => ({
  uses: [...new Set(ingredients.map(([kind]) => kind))],
  ingredients: ingredients.map(([kind, measure]) => ({ kind, measure })),
});

test('the example of the README', () => {
  const pot = [
    tomato,
    egg,
    { kind: 'rice', amount: 1, unit: 'bowl' },
    { kind: 'onion', amount: 1, unit: 'piece' },
    { kind: 'spinach', amount: 1, unit: 'handful' },
  ];
  const all = recipe(['tomato', '4'], ['eggs', '2'], ['rice', '200g'], ['onion', '1'], ['spinach', '']);
  expect(wasteSaved(all, pot)).toBe(780);
});

test('only what the recipe uses counts, never more than there is', () => {
  expect(wasteSaved(recipe(['eggs', '1']), [tomato, egg])).toBe(60);
  expect(wasteSaved(recipe(['tomato', '800g']), [tomato, egg])).toBe(240);
  expect(wasteSaved(recipe(['tomato', '3']), [tomato, { ...tomato, amount: 0.5 }])).toBe(300);
});
