import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CATALOG } from '../../frontend/src/lib/catalog.js';
import { isBasic, searchNames } from '../src/recipes/foods.js';
import { searchRecipes } from '../src/recipes/search.js';

export const meal = (id, name, ingredients, instructions = 'Cook for 10 minutes.') => ({
  idMeal: String(id),
  strMeal: name,
  strInstructions: instructions,
  ...Object.fromEntries(ingredients.flatMap((x, i) => [[`strIngredient${i + 1}`, x], [`strMeasure${i + 1}`, '1 ']])),
});

const find = async (foods, meals) => searchRecipes(foods, { meals: async () => meals });
const names = async (...args) => (await find(...args)).map((r) => r.name);

const tomato = { kind: 'tomato', name: 'Tomato', daysLeft: 0 };
const eggs = { kind: 'eggs', name: 'Egg', daysLeft: 3 };
const onion = { kind: 'onion', name: 'Onion', daysLeft: 5 };
const carrot = { kind: 'carrot', name: 'Carrot', daysLeft: 7 };

test('urgent food wins, even over more food that can wait', async () => {
  const meals = [meal(1, 'Omelette', ['Eggs', 'Onion', 'Carrots']), meal(2, 'Salad', ['Tomatoes'])];
  assert.deepEqual(await names([tomato, eggs, onion, carrot], meals), ['Salad', 'Omelette']);
});

test('then the recipe that uses more food, then the one that needs less shopping', async () => {
  const meals = [
    meal(1, 'Needs feta', ['Tomatoes', 'Feta']),
    meal(2, 'Needs nothing', ['Tomatoes', 'Olive Oil', 'Salt']),
    meal(3, 'Uses eggs too', ['Tomatoes', 'Eggs', 'Feta', 'Basil']),
  ];
  assert.deepEqual(await names([tomato, eggs], meals), ['Uses eggs too', 'Needs nothing', 'Needs feta']);
});

test('a recipe says what it uses, what is missing and how long it takes', async () => {
  const [recipe] = await find([tomato, eggs], [meal(7, 'shakshuka', ['cherry tomatoes', 'Garlic', 'Feta', ''])]);
  assert.equal(recipe.name, 'Shakshuka');
  assert.deepEqual(recipe.uses, ['tomato']);
  assert.equal(recipe.priority, 5 / 8);
  assert.equal(recipe.missing, 1);
  assert.deepEqual(recipe.ingredients, [
    { name: 'cherry tomatoes', measure: '1', kind: 'tomato', basic: false },
    { name: 'Garlic', measure: '1', kind: null, basic: true },
    { name: 'Feta', measure: '1', kind: null, basic: false },
  ]);
  assert.equal(recipe.minutes, 10);
  assert.equal(recipe.estimated, false);
});

test('food typed by the player is found in singular and plural', async () => {
  const leek = { kind: 'other:leek', name: 'Leek', daysLeft: 3 };
  assert.deepEqual(await names([leek], [meal(1, 'Leek soup', ['Leeks']), meal(2, 'Rice', ['Rice'])]), ['Leek soup']);
  assert.deepEqual(searchNames({ kind: 'other:peaches', name: 'peaches' }).includes('peach'), true);
  assert.deepEqual(await names([{ ...leek, name: 'Unicorn' }], [meal(1, 'Leek soup', ['Leeks'])]), []);
});

test('every food of the catalog has names to look for', () => {
  for (const { kind } of CATALOG) assert.ok(searchNames({ kind, name: '?' }).length > 0 && searchNames({ kind, name: '?' })[0] !== '?', kind);
});

test('basics are the ones promised in the README', () => {
  for (const name of ['Water', 'Sea Salt', 'Black Pepper', 'Olive Oil', 'Garlic Clove', 'Unsalted Butter', 'Plain Flour', 'Caster Sugar']) {
    assert.ok(isBasic(name), name);
  }
  for (const name of ['Red Pepper', 'Peanut Butter', 'Butternut Squash', 'Salt Cod', 'Corn Flour', 'Truffle Oil']) {
    assert.ok(!isBasic(name), name);
  }
});
