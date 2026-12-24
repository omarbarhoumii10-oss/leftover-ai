import assert from 'node:assert/strict';
import { test } from 'node:test';
import { strangeFoods } from '../src/recipes/foodWords.js';

const POT = [{ kind: 'tomato', name: 'Tomato' }, { kind: 'eggs', name: 'Egg' }, { kind: 'chicken', name: 'Chicken' }];

test('the pot, the basics and kitchen words are fine', () => {
  const text = `Dice the tomatoes. Heat 1 tablespoon of olive oil with butter, garlic, salt and black pepper. Beat the eggs,
    remove the shell, trim the fat and the skin of the chicken thigh until the juices run clear. Add flour, sugar and water. Squash gently.`;
  assert.deepEqual(strangeFoods(text, POT), []);
});

const HIDDEN = {
  'Finish with grated Parmesan.': ['parmesan'],
  'Add the potatoes and cherries.': ['potato', 'cherry'],
  'Pour in chicken stock.': ['stock'],
  'Slice the red pepper.': ['pepper'],
  'Drizzle with sesame oil.': ['sesame'],
  'Whisk in the baking powder.': ['baking powder'],
  'Sprinkle with brown sugar.': ['brown sugar'],
  'Serve on hot toast.': ['toast'],
  'Fry the onion.': ['onion'],
};
for (const [text, foods] of Object.entries(HIDDEN)) {
  test(`"${text}" names something else`, () => assert.deepEqual(strangeFoods(text, POT), foods));
}

test('a food typed by the player may be named', () => {
  assert.deepEqual(strangeFoods('Slice the leeks and the red pepper.', [{ kind: 'other:leek', name: 'Leek' }, { kind: 'bell-pepper', name: 'Bell pepper' }]), []);
});
