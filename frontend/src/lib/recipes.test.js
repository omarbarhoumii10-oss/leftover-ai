import { afterEach, expect, test, vi } from 'vitest';
import { findRecipes, knownRecipes, searchKey } from './recipes.js';

afterEach(() => vi.unstubAllGlobals());

const egg = { id: 1, kind: 'eggs', name: 'Egg', daysLeft: 3, amount: 2 };
const rice = { id: 2, kind: 'rice', name: 'Cooked rice', daysLeft: 0, amount: 1 };

test('the order in the pot does not change the search', () => {
  expect(searchKey([egg, rice])).toBe(searchKey([rice, egg]));
  expect(JSON.parse(searchKey([egg]))).toEqual([{ kind: 'eggs', name: 'Egg', daysLeft: 3 }]);
});

test('an answer is remembered, a failure is not', async () => {
  const key = searchKey([egg]);
  vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 502 })));
  await expect(findRecipes(key)).rejects.toThrow('502');
  expect(knownRecipes(key)).toBeUndefined();
  vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, json: async () => ({ recipes: [] }) })));
  await findRecipes(key);
  expect(knownRecipes(key)).toEqual([]);
  expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({ foods: [{ kind: 'eggs', name: 'Egg', daysLeft: 3 }] });
});
