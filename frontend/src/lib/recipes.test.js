import { afterEach, expect, test, vi } from 'vitest';
import { aiReason, aiSearch, bookSearch, withoutShopping } from './recipes.js';

afterEach(() => vi.unstubAllGlobals());

const answer = (ok, body) => vi.stubGlobal('fetch', vi.fn(async () => ({ ok, json: async () => body })));

const egg = { id: 1, kind: 'eggs', name: 'Egg', daysLeft: 3, amount: 2, unit: 'piece' };
const rice = { id: 2, kind: 'rice', name: 'Cooked rice', daysLeft: 0, amount: 1, unit: 'bowl' };

const EGG = { kind: 'eggs', name: 'Egg', amount: 2, unit: 'piece', daysLeft: 3 };

test('the order in the pot does not change the search', () => {
  expect(bookSearch.keyOf([egg, rice], false)).toBe(bookSearch.keyOf([rice, egg], false));
  expect(JSON.parse(bookSearch.keyOf([egg], false))).toEqual({ foods: [EGG], noShopping: false });
});

test('zero shopping is another search in the book, but not for the AI', () => {
  expect(bookSearch.keyOf([egg], true)).not.toBe(bookSearch.keyOf([egg], false));
  expect(aiSearch.keyOf([egg], true)).toBe(aiSearch.keyOf([egg], false));
  expect(JSON.parse(aiSearch.keyOf([egg], true))).toEqual({ foods: [EGG] });
});

test('an answer is remembered, a failure is not', async () => {
  const key = bookSearch.keyOf([egg], true);
  answer(false, { error: 'recipes-unavailable' });
  await expect(bookSearch.find(key)).rejects.toMatchObject({ code: 'recipes-unavailable' });
  expect(bookSearch.known(key)).toBeUndefined();
  answer(true, { recipes: [], hidden: 3 });
  await bookSearch.find(key);
  expect(bookSearch.known(key)).toEqual({ recipes: [], hidden: 3 });
  expect(aiSearch.known(key)).toBeUndefined();
  expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({ foods: [EGG], noShopping: true });
});

test('every failure of the AI has a sentence', async () => {
  answer(false, { error: 'ai-quota' });
  const error = await aiSearch.find(aiSearch.keyOf([egg])).catch((e) => e);
  expect(aiReason(error.code)).toMatch(/enough/);
  expect(aiReason(undefined)).toMatch(/did not answer/);
});

test('without shopping, only a recipe marked as certain is shown', () => {
  const recipes = [{ id: 1, noShopping: true }, { id: 2, noShopping: false }, { id: 3 }];
  expect(withoutShopping(recipes).map((r) => r.id)).toEqual([1]);
});

test('a backend older than the page is refused, and not remembered', async () => {
  const book = bookSearch.keyOf([rice], true);
  for (const old of [{ recipes: [{ id: 1 }] }, { recipes: [] }, { recipes: [{ id: 1 }], hidden: 0 }]) {
    answer(true, old);
    await expect(bookSearch.find(book)).rejects.toMatchObject({ code: 'outdated' });
  }
  expect(bookSearch.known(book)).toBeUndefined();
  answer(true, { recipe: { id: 'ai' } });
  await expect(aiSearch.find(aiSearch.keyOf([rice]))).rejects.toMatchObject({ code: 'outdated' });
  expect(aiReason('outdated')).toMatch(/Restart/);
});
