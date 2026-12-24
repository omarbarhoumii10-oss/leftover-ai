import { expect, test } from 'vitest';
import { gameReducer, parseGame, writeGame } from './game.js';
import { newImpact } from './impact.js';

const today = '2026-12-24';
const food = (id, kind, amount, unit = 'piece', more) => ({ id, kind, name: kind, amount, unit, useBy: today, ...more });
const start = (...foods) => {
  const ids = foods.map((f) => f.id);
  return { kitchen: { foods, basket: ids, pot: ids }, impact: newImpact(today), last: null };
};
const recipe = (measures, more) => ({
  id: '1',
  name: 'Test',
  uses: Object.keys(measures),
  ingredients: Object.entries(measures).map(([kind, measure]) => ({ kind, measure })),
  noShopping: true,
  ...more,
});
const act = (game, ...actions) => actions.reduce((g, a) => gameReducer(g, { today, ...a }), game);
const omelette = { type: 'cook', recipe: recipe({ eggs: '2', tomato: '1' }), noShopping: true };
const amounts = ({ kitchen }) => kitchen.foods.map((f) => [f.kind, f.amount]);

test('a cooked dish leaves the fridge and joins the total', () => {
  const game = act(start(food(1, 'eggs', 3), food(2, 'tomato', 1)), omelette);
  expect(amounts(game)).toEqual([['eggs', 1]]);
  expect(game.kitchen).toMatchObject({ basket: [], pot: [] });
  expect(game.impact).toMatchObject({ grams: 240, dishes: 1, noShopping: 1, lastMinute: 1 });
  expect(game.last).toMatchObject({ grams: 240, badges: ['first-dish', 'last-minute'] });
});

test('the same dish never counts twice: second click, reload, other tab', () => {
  const pot = start(food(1, 'eggs', 3), food(2, 'tomato', 1));
  const once = act(pot, omelette);
  expect(act(once, omelette)).toEqual(once);
  const reloaded = parseGame(writeGame(once), today);
  expect(reloaded).toEqual(once);
  expect(act(reloaded, omelette).impact.grams).toBe(240);
  expect(act(pot, { type: 'load', text: writeGame(once) }, omelette).impact.grams).toBe(240);
});

test('undo gives back the food and takes back the impact, once', () => {
  const pot = start(food(1, 'eggs', 3), food(2, 'tomato', 1));
  const undone = act(pot, omelette, { type: 'undoCook' });
  expect(undone).toEqual(pot);
  expect(act(undone, { type: 'undoCook' })).toEqual(pot);
});

test('undo is gone once the kitchen has changed', () => {
  const added = { type: 'add', food: { kind: 'rice', name: 'Rice', amount: 1, unit: 'bowl', useBy: today } };
  const game = act(start(food(1, 'eggs', 2), food(2, 'tomato', 1)), omelette, added, { type: 'undoCook' });
  expect(game.impact.grams).toBe(240);
  expect(amounts(game)).toEqual([['rice', 1]]);
});

test('several dishes from one food never save more than it weighs', () => {
  let game = start(food(1, 'tomato', 3));
  for (let i = 0; i < 6; i++) {
    game = act({ ...game, kitchen: { ...game.kitchen, basket: [1], pot: game.kitchen.foods.map((f) => f.id) } }, {
      type: 'cook',
      recipe: recipe({ tomato: '100g' }),
    });
  }
  expect(game.kitchen.foods).toEqual([]);
  expect(game.impact.grams).toBeLessThanOrEqual(360);
  expect(game.impact.grams).toBeGreaterThan(350);
});

test('sample food is cooked but not counted, and the food of the player goes first', () => {
  const samples = act(start(food(1, 'eggs', 2, 'piece', { sample: true }), food(2, 'tomato', 1, 'piece', { sample: true })), omelette);
  expect(samples.impact).toMatchObject({ grams: 0, dishes: 0, badges: {} });
  expect(samples.last).toMatchObject({ grams: 0, hasSample: true });
  expect(amounts(samples)).toEqual([]);

  const mixed = start(food(1, 'eggs', 2, 'piece', { sample: true }), food(2, 'eggs', 1), food(3, 'tomato', 1));
  const game = act(mixed, omelette);
  expect(game.impact.grams).toBe(180);
  expect(amounts(game)).toEqual([['eggs', 1]]);
});

test('a measure that cannot be compared saves nothing and stays in the fridge', () => {
  const game = act(start(food(1, 'eggs', 1), food(2, 'rice', 1, 'bowl')), {
    type: 'cook',
    recipe: recipe({ eggs: '1', rice: '1 cup' }, { noShopping: false }),
    noShopping: true,
  });
  expect(amounts(game)).toEqual([['rice', 1]]);
  expect(game.impact).toMatchObject({ grams: 60, noShopping: 0 });
  expect(game.last.unsure).toEqual(['rice']);
});

test('adding food never turns a sample into real food', () => {
  const game = act(start(food(1, 'eggs', 2, 'piece', { sample: true })), { type: 'add', food: { ...food(0, 'eggs', 1), id: undefined } });
  expect(game.kitchen.foods.map((f) => [f.amount, !!f.sample])).toEqual([[2, true], [1, false]]);
});

test('throwing away food past its date does not hide it', () => {
  const later = { useBy: '2026-12-31' };
  const game = { ...start(food(1, 'eggs', 1, 'piece', { useBy: '2026-12-26' }), food(2, 'tomato', 1, 'piece', later)) };
  const thrown = gameReducer(game, { type: 'remove', id: 1, today: '2026-12-28' });
  expect(thrown.impact).toMatchObject({ cleanDays: 0, nextDay: '2026-12-29' });
});

test('a damaged part starts again alone, an old save keeps its fridge', () => {
  const game = act(start(food(1, 'eggs', 2), food(2, 'tomato', 1), food(3, 'rice', 1, 'bowl')), omelette);
  const saved = JSON.parse(writeGame(game));
  const { impact, last, ...old } = saved;
  expect(parseGame(JSON.stringify(old), today)).toEqual({ ...game, impact: newImpact(today), last: null });
  expect(parseGame(JSON.stringify({ ...saved, foods: 'x' }), today).impact.grams).toBe(240);
  expect(parseGame(JSON.stringify({ ...saved, last: { grams: 5 } }), today)).toEqual({ ...game, last: null });
  expect(parseGame('{', today).kitchen.foods).toHaveLength(10);
  expect(parseGame(null, today).impact).toEqual(newImpact(today));
});
