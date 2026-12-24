import { expect, test } from 'vitest';
import { foodName, parseFood, quantityLabel } from '../../../shared/catalog.js';

test.each([
  ['half a lemon', 'lemon', 0.5, 'Lemon', 'Half left'],
  ['3 eggs', 'eggs', 3, 'Eggs', '3 left'],
  ['an onion', 'onion', 1, 'Onion', '1 left'],
  ['TOMATOES', 'tomato', 1, 'Tomato', '1 left'],
  ['half a block of cheese', 'cheese', 0.5, 'Cheese', 'Half a block'],
  ['2 slices of ham', 'ham', 2, 'Ham', '2 slices'],
  ['rice', 'rice', 1, 'Cooked rice', '1 bowl'],
  ['  2   carrots ', 'carrot', 2, 'Carrots', '2 left'],
  ['1,5 potatoes', 'potato', 1.5, 'Potatoes', '1.5 left'],
  ['avocado', 'other:avocado', 1, 'Avocado', '1 left'],
  ['pâté', 'other:pâté', 1, 'Pâté', '1 left'],
])('"%s" is understood', (text, kind, amount, name, quantity) => {
  const food = parseFood(text);
  expect(food).toMatchObject({ kind, amount });
  expect(foodName(food)).toBe(name);
  expect(quantityLabel(food)).toBe(quantity);
});

test.each(['', '   ', '12', '3 5', '!!'])('"%s" has no food in it', (text) => {
  expect(parseFood(text)).toBeNull();
});

test('silly amounts and long names are kept in bounds', () => {
  expect(parseFood('0 eggs').amount).toBe(0.5);
  expect(parseFood('5000 eggs').amount).toBe(99);
  expect(parseFood('x'.repeat(200)).name).toHaveLength(40);
});
