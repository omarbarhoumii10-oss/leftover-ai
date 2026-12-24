import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CATALOG } from '../../shared/catalog.js';
import { isBasic, searchNames } from '../src/recipes/foods.js';
import { searchRecipes } from '../src/recipes/search.js';

export const meal = (id, name, ingredients, instructions = 'Cook for 10 minutes.') => ({
  idMeal: String(id),
  strMeal: name,
  strInstructions: instructions,
  ...Object.fromEntries(ingredients.flatMap((x, i) => [[`strIngredient${i + 1}`, x], [`strMeasure${i + 1}`, '1 ']])),
});

const search = (foods, meals, options) => searchRecipes(foods, { meals: async () => meals }, options);
const find = async (...args) => (await search(...args)).recipes;
const names = async (...args) => (await find(...args)).map((r) => r.name);

const tomato = { kind: 'tomato', name: 'Tomato', amount: 2, unit: 'piece', daysLeft: 0 };
const eggs = { kind: 'eggs', name: 'Egg', amount: 2, unit: 'piece', daysLeft: 3 };
const onion = { kind: 'onion', name: 'Onion', amount: 1, unit: 'piece', daysLeft: 5 };
const carrot = { kind: 'carrot', name: 'Carrot', amount: 3, unit: 'piece', daysLeft: 7 };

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
    { name: 'cherry tomatoes', measure: '1', kind: 'tomato', basic: false, enough: true },
    { name: 'Garlic', measure: '1', kind: null, basic: true },
    { name: 'Feta', measure: '1', kind: null, basic: false },
  ]);
  assert.equal(recipe.noShopping, false);
  assert.equal(recipe.minutes, 10);
  assert.equal(recipe.estimated, false);
});

test('food typed by the player is found in singular and plural', async () => {
  const leek = { kind: 'other:leek', name: 'Leek', amount: 1, unit: 'piece', daysLeft: 3 };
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
  for (const name of ['Red Pepper', 'Peanut Butter', 'Butternut Squash', 'Brown Sugar', 'Salt Cod', 'Corn Flour', 'Truffle Oil']) {
    assert.ok(!isBasic(name), name);
  }
});

// A recipe with its measures: { Tomatoes: '2', Salt: 'Pinch' }
const measured = (id, name, list) => {
  const recipe = meal(id, name, Object.keys(list));
  Object.values(list).forEach((measure, i) => (recipe[`strMeasure${i + 1}`] = measure));
  return recipe;
};
const MEALS = [
  measured(1, 'Feasible', { Tomatoes: '2 large, chopped', Eggs: '2', 'Olive Oil': '1 tbs', Salt: 'Pinch' }),
  measured(2, 'Needs feta', { Tomatoes: '2', Feta: '100g' }),
  measured(3, 'Needs four eggs', { Tomatoes: '2', Eggs: '4' }),
  measured(4, 'Needs a cup of tomatoes', { Tomatoes: '1 cup', Eggs: '1' }),
  measured(5, 'Says no amount', { Tomatoes: '' }),
  measured(6, 'Eggs twice', { Eggs: '2', Egg: '1 beaten' }),
];

test('without shopping, only a recipe that is certain to work is kept', async () => {
  const { recipes, hidden } = await search([tomato, eggs], MEALS, { noShopping: true });
  assert.deepEqual(recipes.map((r) => r.name), ['Feasible']);
  assert.equal(hidden, 5);
});

test('with shopping, every recipe stays and says what is short', async () => {
  const { recipes, hidden } = await search([tomato, eggs], MEALS);
  assert.equal(recipes.length, 5);
  assert.equal(hidden, 0);
  const four = recipes.find((r) => r.name === 'Needs four eggs');
  assert.deepEqual([four.missing, four.noShopping, four.ingredients[1].enough], [0, false, false]);
  const cup = recipes.find((r) => r.name === 'Needs a cup of tomatoes');
  assert.deepEqual([cup.noShopping, cup.ingredients[0].enough], [false, null]);
});

test('the filter comes before the choice of the best five', async () => {
  const many = Array.from({ length: 9 }, (_, i) => measured(i + 10, 'Needs feta', { Tomatoes: '1', Eggs: '1', Feta: '1' }));
  const last = measured(99, 'Boiled egg', { Eggs: '1' });
  assert.deepEqual((await find([tomato, eggs], [...many, last], { noShopping: true })).map((r) => r.name), ['Boiled egg']);
});
