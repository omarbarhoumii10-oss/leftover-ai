import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createApp } from '../src/app.js';
import { createMealdb, MealdbError } from '../src/recipes/mealdb.js';

const SALAD = { idMeal: '1', strMeal: 'Salad', strInstructions: 'Mix.', strIngredient1: 'Tomatoes' };
const answer = (letter, status = 200) => ({
  ok: status === 200,
  status,
  json: async () => ({ meals: letter === 's' ? [SALAD] : null }),
});
const letterOf = (url) => url.at(-1);

async function search(mealdb, body) {
  const server = createApp({ mealdb }).listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  try {
    const res = await fetch(`http://127.0.0.1:${server.address().port}/api/recipes/search`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
    return { status: res.status, body: await res.json() };
  } finally {
    server.close();
  }
}

const tomato = { kind: 'tomato', name: 'Tomato', amount: 2, unit: 'piece', daysLeft: 0 };
const mealdb = { meals: async () => [SALAD] };

test('the search answers with recipes', async () => {
  const { status, body } = await search(mealdb, { foods: [tomato] });
  assert.equal(status, 200);
  assert.equal(body.recipes[0].name, 'Salad');
});

test('nothing found, or only food past its date, is an empty list', async () => {
  assert.deepEqual((await search({ meals: async () => [] }, { foods: [tomato] })).body, { recipes: [], hidden: 0 });
  assert.deepEqual((await search(mealdb, { foods: [{ ...tomato, daysLeft: -1 }] })).body, { recipes: [], hidden: 0 });
});

test('bad requests are refused', async () => {
  for (const foods of [undefined, [], [{}], [{ ...tomato, name: '1' }], [{ ...tomato, daysLeft: 'x' }], [{ ...tomato, amount: 0 }], Array(41).fill(tomato)]) {
    assert.equal((await search(mealdb, { foods })).status, 400);
  }
});

test('the route passes the no shopping mode on', async () => {
  const { body } = await search(mealdb, { foods: [tomato], noShopping: true });
  assert.deepEqual(body, { recipes: [], hidden: 1 });
  assert.equal((await search(mealdb, { foods: [tomato], noShopping: 'yes' })).status, 400);
});

test('a silent TheMealDB gives a 502', async (t) => {
  t.mock.method(console, 'error', () => {});
  const down = createMealdb({ fetch: async () => { throw new Error('offline'); } });
  const { status, body } = await search(down, { foods: [tomato] });
  assert.equal(status, 502);
  assert.deepEqual(body, { error: 'recipes-unavailable' });
});

test('the recipes are read once a day, even for searches at the same time', async () => {
  let calls = 0;
  let time = 0;
  const db = createMealdb({ now: () => time, fetch: async (url) => { calls += 1; return answer(letterOf(url)); } });
  assert.deepEqual(await db.meals(), [SALAD]);
  await Promise.all([db.meals(), db.meals()]);
  assert.equal(calls, 26);
  time += 25 * 60 * 60 * 1000;
  await Promise.all([db.meals(), db.meals()]);
  assert.equal(calls, 52);
});

test('a refused burst is tried again once', async () => {
  const seen = new Set();
  const db = createMealdb({
    retryDelay: 0,
    fetch: async (url) => {
      const first = !seen.has(url);
      seen.add(url);
      return answer(letterOf(url), first ? 429 : 200);
    },
  });
  assert.equal((await db.meals()).length, 1);
  await assert.rejects(createMealdb({ retryDelay: 0, fetch: async () => answer('a', 429) }).meals(), MealdbError);
});

test('old recipes are kept when TheMealDB stops answering', async (t) => {
  t.mock.method(console, 'error', () => {});
  let time = 0;
  let up = true;
  const db = createMealdb({ now: () => time, fetch: async (url) => answer(letterOf(url), up ? 200 : 500) });
  await db.meals();
  time += 25 * 60 * 60 * 1000;
  up = false;
  assert.deepEqual(await db.meals(), [SALAD]);
});
