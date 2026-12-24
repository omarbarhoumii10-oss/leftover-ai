import { expect, test } from 'vitest';
import { dishLook, duration, listNames, plateSteps } from './dish.js';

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

const recipe = (name, text = '', more) => ({ name, uses: ['eggs'], steps: [{ text }], ...more });

test.each([
  ['Bread omelette', 'omelette'],
  ['Tomato Spinach Scramble', 'scramble'],
  ['Ham and tomato toast', 'toast'],
  ['Tuna pasta salad', 'salad'],
  ['Leek & Potato Soup', 'soup'],
  ['Shakshouka', 'skillet'],
  ['Phoenix rice', 'skillet'],
])('"%s" looks like: %s', (name, look) => expect(dishLook(recipe(name)).look).toBe(look));

test('pasta is seen from the food, and the word of Gemini comes first', () => {
  expect(dishLook(recipe('Bolognese', '', { uses: ['pasta'] })).look).toBe('pasta');
  expect(dishLook(recipe('Tomato toast', '', { look: 'skillet', eggs: 'boiled' }))).toEqual({ look: 'skillet', eggs: 'boiled' });
  const scramble = recipe('Tomato Scramble', '', { look: 'skillet', eggs: 'scrambled' });
  expect(dishLook(scramble).look).toBe('scramble');
  // An egg style that says nothing is read from the steps.
  expect(dishLook(recipe('Rice', 'Scramble them.', { look: 'skillet', eggs: 'none' })).eggs).toBe('scrambled');
});

test.each([
  ['Crack the eggs into the pan.', 'fried'],
  ['Beat the eggs with salt.', 'scrambled'],
  ['Boil the eggs for 8 minutes.', 'boiled'],
  ['Add the hard-boiled eggs.', 'boiled'],
  ['Boil the rice. Fry the eggs.', 'fried'],
])('"%s" gives eggs that are %s', (text, eggs) => expect(dishLook(recipe('Rice', text)).eggs).toBe(eggs));
