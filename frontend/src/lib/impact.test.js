import { expect, test } from 'vitest';
import { euros, weight } from './format.js';
import { addDish, BADGES, co2GramsSaved, countDays, eurosSaved, levelOf, newImpact, parseImpact } from './impact.js';

const DAY = '2026-12-24';
const start = newImpact(DAY);
const dish = (grams, { sample, useBy = '2026-12-30', noShopping = false } = {}) => ({
  taken: [{ food: { sample, useBy }, grams }],
  noShopping,
  today: DAY,
});
const cook = (impact, ...dishes) => dishes.reduce(addDish, impact);

test('money and CO2 follow the averages, rounded down', () => {
  expect(eurosSaved(1000)).toBe(3);
  expect(co2GramsSaved(1000)).toBe(2500);
  expect(euros(eurosSaved(780))).toBe('€2.34');
  expect(weight(co2GramsSaved(780))).toBe('1.9 kg');
  expect([0, 999, 1000, 1999].map(weight)).toEqual(['0 g', '999 g', '1.0 kg', '1.9 kg']);
  expect(euros(0.29)).toBe('€0.29');
});

test.each([
  [0, 1, 0],
  [499, 1, 0.998],
  [500, 2, 0],
  [1250, 2, 0.5],
  [2000, 3, 0],
  [5000, 4, 0],
  [9999, 4, 0.9998],
  [10000, 5, 1],
  [50000, 5, 1],
])('%s g is level %s', (grams, number, progress) => {
  const level = levelOf(grams);
  expect(level.number).toBe(number);
  expect(level.progress).toBeCloseTo(progress);
  expect(Boolean(level.next)).toBe(number < 5);
});

test('the total adds up dish after dish', () => {
  expect(cook(start, dish(300), dish(480))).toMatchObject({ grams: 780, dishes: 2 });
});

test('sample food and dishes that saved nothing certain do not count', () => {
  expect(cook(start, dish(300, { sample: true }))).toBe(start);
  expect(addDish(start, { taken: [], noShopping: true, today: DAY })).toBe(start);
});

test.each([
  ['one-kilo', [dish(999)], [dish(1)]],
  ['five-kilos', [dish(4999)], [dish(1)]],
  ['zero-shopping', [...Array(9).fill(dish(1, { noShopping: true })), dish(1)], [dish(1, { noShopping: true })]],
  ['last-minute', [dish(1, { useBy: '2026-12-25' })], [dish(1, { useBy: DAY })]],
  ['first-dish', [], [dish(1)]],
])('badge %s comes at its goal, not before', (id, before, last) => {
  const almost = cook(start, ...before);
  expect(almost.badges[id]).toBeUndefined();
  expect(cook(almost, ...last).badges[id]).toBe(DAY);
});

const fridge = [{ useBy: '2026-12-31' }];

test('the week without waste is 7 full days', () => {
  expect(countDays(start, fridge, '2026-12-30')).toMatchObject({ cleanDays: 6, badges: {} });
  const week = countDays(start, fridge, '2026-12-31');
  expect(week).toMatchObject({ cleanDays: 7, badges: { 'clean-week': '2026-12-31' } });
  // Looking again on the same day adds nothing.
  expect(countDays(week, fridge, '2026-12-31')).toEqual(week);
});

test('food past its date starts the row again, the day after it is gone', () => {
  const bad = countDays(start, [{ useBy: '2026-12-26' }], '2026-12-28');
  expect(bad).toMatchObject({ cleanDays: 0, nextDay: '2026-12-29', badges: {} });
  expect(countDays(bad, fridge, '2026-12-28').cleanDays).toBe(0);
  expect(countDays(bad, fridge, '2026-12-30').cleanDays).toBe(1);
});

test('a week won while the game was closed stays won', () => {
  const late = countDays(start, [{ useBy: '2026-12-30' }], '2027-01-10');
  expect(late).toMatchObject({ cleanDays: 0, badges: { 'clean-week': '2027-01-10' } });
});

test('an empty or sample fridge pauses the row', () => {
  const three = countDays(start, fridge, '2026-12-27');
  const pause = countDays(three, [{ useBy: '2026-12-20', sample: true }], '2026-12-29');
  expect(pause).toMatchObject({ cleanDays: 3, nextDay: '2026-12-29' });
  expect(countDays(pause, [], '2026-12-30').cleanDays).toBe(3);
});

test('a clock moved back does not add days', () => {
  const back = countDays({ ...start, nextDay: '2027-06-01', cleanDays: 2 }, fridge, DAY);
  expect(back).toMatchObject({ cleanDays: 2, nextDay: DAY });
});

test('a damaged impact is refused, unknown badges are dropped', () => {
  expect(parseImpact(start)).toEqual(start);
  expect(parseImpact({ ...start, badges: { 'first-dish': DAY, hacker: DAY } }).badges).toEqual({ 'first-dish': DAY });
  for (const bad of [undefined, {}, { ...start, grams: -1 }, { ...start, grams: '9' }, { ...start, nextDay: 'x' }]) {
    expect(parseImpact(bad)).toBeNull();
  }
  expect(new Set(BADGES.map((b) => b.id)).size).toBe(6);
});
