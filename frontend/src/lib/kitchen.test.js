import { expect, test } from 'vitest';
import { kitchenReducer, parseKitchen, sampleKitchen, viewKitchen } from './kitchen.js';

const TODAY = '2026-05-10';
const lemon = { kind: 'lemon', name: 'Lemon', amount: 1, unit: 'piece', useBy: '2026-05-11' };
const empty = { foods: [], basket: [], pot: [] };
const kinds = (foods) => foods.map((f) => f.kind);

test('urgent food comes first, sorted by date', () => {
  const view = viewKitchen(sampleKitchen(TODAY), TODAY);
  expect(kinds(view.urgent)).toEqual(['tomato', 'rice', 'spinach', 'chicken', 'mushroom']);
  expect(kinds(view.later)).toEqual(['eggs', 'onion', 'cheese', 'carrot', 'pasta']);
  expect(view.expired).toEqual([]);
});

test('time passing makes food urgent, then takes it out of the basket', () => {
  const kitchen = kitchenReducer(empty, { type: 'add', food: lemon });
  expect(kinds(viewKitchen(kitchen, '2026-05-09').later)).toEqual(['lemon']);
  expect(kinds(viewKitchen(kitchen, '2026-05-11').urgent)).toEqual(['lemon']);
  const late = viewKitchen(kitchen, '2026-05-12');
  expect(kinds(late.expired)).toEqual(['lemon']);
  expect(late.basket).toEqual([]);
});

test('toggling puts food in the basket and back', () => {
  const picked = kitchenReducer(sampleKitchen(TODAY), { type: 'toggle', id: 2 });
  expect(kinds(viewKitchen(picked, TODAY).basket)).toEqual(['eggs']);
  expect(kitchenReducer(picked, { type: 'toggle', id: 2 }).basket).toEqual([]);
});

test('picking urgent food keeps what was in the basket, once', () => {
  const picked = kitchenReducer({ ...sampleKitchen(TODAY), basket: [2, 1] }, { type: 'pick', ids: [1, 4] });
  expect(picked.basket).toEqual([2, 1, 4]);
});

test('added food goes in the basket, and the same food with the same date is merged', () => {
  const once = kitchenReducer(empty, { type: 'add', food: lemon });
  const twice = kitchenReducer(once, { type: 'add', food: lemon });
  expect(twice.foods).toHaveLength(1);
  expect(twice.foods[0].amount).toBe(2);
  expect(twice.basket).toEqual([1]);
  const other = kitchenReducer(twice, { type: 'add', food: { ...lemon, useBy: '2026-05-20' } });
  expect(other.foods.map((f) => f.id)).toEqual([1, 2]);
});

test('removing food also empties it from the basket', () => {
  const kitchen = kitchenReducer({ ...sampleKitchen(TODAY), basket: [1, 2] }, { type: 'remove', id: 1 });
  expect(kitchen.basket).toEqual([2]);
  expect(kitchen.foods).toHaveLength(9);
});

test('only food from the basket goes in the pot, once', () => {
  const kitchen = { ...sampleKitchen(TODAY), basket: [1, 2] };
  const put = (state, id) => kitchenReducer(state, { type: 'putInPot', id });
  expect(put(put(put(kitchen, 1), 1), 3).pot).toEqual([1]);
  expect(kitchenReducer(put(kitchen, 1), { type: 'takeOutOfPot', id: 1 }).pot).toEqual([]);
});

test('food leaving the basket or the fridge leaves the pot too', () => {
  const kitchen = { ...sampleKitchen(TODAY), basket: [1, 2], pot: [1, 2] };
  expect(kitchenReducer(kitchen, { type: 'toggle', id: 1 }).pot).toEqual([2]);
  expect(kitchenReducer(kitchen, { type: 'remove', id: 2 }).pot).toEqual([1]);
  expect(viewKitchen(kitchen, '2026-05-11').pot.map((f) => f.kind)).toEqual(['eggs']);
});

test('clearing the sample keeps the food the player added', () => {
  const kitchen = kitchenReducer(sampleKitchen(TODAY), { type: 'add', food: lemon });
  expect(kinds(kitchenReducer(kitchen, { type: 'clearSample' }).foods)).toEqual(['lemon']);
});

test('a saved kitchen is read back, a damaged one is ignored', () => {
  const kitchen = { ...sampleKitchen(TODAY), basket: [3], pot: [3] };
  expect(parseKitchen(JSON.stringify(kitchen))).toEqual(kitchen);
  const { pot, ...older } = kitchen;
  expect(parseKitchen(JSON.stringify(older))).toEqual({ ...kitchen, pot: [] });
  const badDate = { foods: [{ ...lemon, id: 1, useBy: 'soon' }], basket: [] };
  for (const text of [null, '', '{', '[]', '{"foods":[null],"basket":[]}', JSON.stringify(badDate)]) {
    expect(parseKitchen(text)).toBeNull();
  }
});
