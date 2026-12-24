import { expect, test } from 'vitest';
import { duration, listNames, plateSteps } from './dish.js';

test('durations', () => {
  expect([1, 25, 60, 90, 125].map((m) => duration(m))).toEqual(['1 minute', '25 minutes', '1 hour', '1 h 30', '2 h 05']);
  expect([5, 120].map((m) => duration(m, true))).toEqual(['5 min', '2 h']);
});

test('the plate fills up as the steps name the food', () => {
  const steps = [{ text: 'Chop the tomatoes.' }, { text: 'Add an egg, not eggplant.' }, { text: 'Serve.' }];
  expect(plateSteps(steps, ['eggs', 'tomato', 'rice'])).toEqual([['tomato'], ['tomato', 'eggs'], ['tomato', 'eggs', 'rice']]);
});

test('a step that lists its food is trusted', () => {
  const steps = [{ text: 'Keep the eggs aside.', uses: ['onion'] }, { text: 'Serve.', uses: [] }];
  expect(plateSteps(steps, ['eggs', 'onion'])).toEqual([['onion'], ['onion', 'eggs']]);
});

test('any name typed by the player is safe', () => {
  const steps = [{ text: 'Slice the leeks.' }, { text: 'Serve.' }];
  expect(plateSteps(steps, ['other:leek', 'other:c++ (raw'])).toEqual([['other:leek'], ['other:leek', 'other:c++ (raw']]);
});

test('names in a sentence', () => {
  expect(listNames(['Tomatoes'])).toBe('tomatoes');
  expect(listNames(['Tomatoes', 'Cooked rice', 'Egg'])).toBe('tomatoes, cooked rice and egg');
});
