import { addDays, daysBetween, isDay } from './dates.js';

// What a kilo of saved food is worth. Averages, sources in the README: always show the results with "~".
export const EUROS_PER_KG = 3;
export const CO2_KG_PER_KG = 2.5;

export const eurosSaved = (grams) => (grams / 1000) * EUROS_PER_KG;
export const co2GramsSaved = (grams) => grams * CO2_KG_PER_KG;

// `from` is the food saved, in grams, that opens the level.
export const LEVELS = [
  { name: 'Leftover rookie', from: 0 },
  { name: 'Fridge scout', from: 500 },
  { name: 'Waste fighter', from: 2000 },
  { name: 'Anti-waste chef', from: 5000 },
  { name: 'Fridge master', from: 10000 },
];

// progress goes from 0 to 1 between this level and the next one. The last level has no `next`.
export function levelOf(grams) {
  const index = LEVELS.findLastIndex((level) => grams >= level.from);
  const level = LEVELS[index];
  const next = LEVELS[index + 1];
  const progress = next ? (grams - level.from) / (next.from - level.from) : 1;
  return { number: index + 1, name: level.name, next, progress };
}

// A badge is earned when its count in the impact reaches the goal.
export const BADGES = [
  { id: 'first-dish', name: 'First dish', text: 'Cook your first dish.', count: 'dishes', goal: 1, unit: 'dish' },
  {
    id: 'last-minute',
    name: 'Last-minute hero',
    text: 'Cook a food on its very last day.',
    count: 'lastMinute',
    goal: 1,
    unit: 'dish',
  },
  { id: 'one-kilo', name: '1 kg saved', text: 'Save 1 kg of food.', count: 'grams', goal: 1000, unit: 'g' },
  { id: 'five-kilos', name: '5 kg saved', text: 'Save 5 kg of food.', count: 'grams', goal: 5000, unit: 'g' },
  {
    id: 'zero-shopping',
    name: 'Zero shopping x10',
    text: 'Cook 10 dishes with “Nothing to buy” on.',
    count: 'noShopping',
    goal: 10,
    unit: 'dishes',
  },
  {
    id: 'clean-week',
    name: '7 days without waste',
    text: 'Keep your fridge free of food past its date for 7 days in a row.',
    count: 'cleanDays',
    goal: 7,
    unit: 'days',
  },
];

// cleanDays counts the full days in a row without waste. nextDay is the first day not counted yet.
export const newImpact = (today) => ({
  grams: 0,
  dishes: 0,
  lastMinute: 0,
  noShopping: 0,
  cleanDays: 0,
  nextDay: today,
  badges: {},
});

// Badges stay once earned, with the day they were.
function award(impact, today) {
  const earned = BADGES.filter(({ id, count, goal }) => !impact.badges[id] && impact[count] >= goal);
  if (earned.length === 0) return impact;
  return { ...impact, badges: { ...impact.badges, ...Object.fromEntries(earned.map(({ id }) => [id, today])) } };
}

// `taken` lists the foods used by the dish, with their grams. Sample food is not real: it never counts.
// A dish that saved nothing certain does not count either, as its food stays in the fridge.
export function addDish(impact, { taken, noShopping, today }) {
  const real = taken.filter(({ food }) => !food.sample);
  const grams = Math.floor(real.reduce((sum, t) => sum + t.grams, 0) + 1e-6);
  if (grams === 0) return impact;
  const counted = {
    ...impact,
    grams: impact.grams + grams,
    dishes: impact.dishes + 1,
    lastMinute: impact.lastMinute + (real.some(({ food }) => food.useBy === today) ? 1 : 0),
    noShopping: impact.noShopping + (noShopping ? 1 : 0),
  };
  return award(counted, today);
}

// Counts the days gone by. Call it before the fridge changes: it held the same food on all those days.
// Days with no food of the player are skipped: they neither add to the row nor break it.
export function countDays(impact, foods, today) {
  // The clock of the device was moved back.
  const nextDay = daysBetween(today, impact.nextDay) > 1 ? today : impact.nextDay;
  const dates = foods.filter((f) => !f.sample).map((f) => f.useBy);
  if (dates.length === 0) return nextDay >= today ? { ...impact, nextDay } : { ...impact, nextDay: today };

  const firstBadDay = addDays(dates.sort()[0], 1);
  const wasted = firstBadDay <= today;
  const until = wasted ? firstBadDay : today;
  const cleanDays = impact.cleanDays + Math.max(0, daysBetween(nextDay, until));
  const counted = award({ ...impact, cleanDays, nextDay: nextDay > today ? nextDay : today }, today);
  // Today is spoiled too: a new row starts tomorrow at the earliest.
  return wasted ? { ...counted, cleanDays: 0, nextDay: addDays(today, 1) } : counted;
}

const isCount = (n) => Number.isInteger(n) && n >= 0;

// Reads a saved impact. Returns null if it is missing or damaged.
export function parseImpact(saved) {
  const { grams, dishes, lastMinute, noShopping, cleanDays, nextDay, badges } = saved ?? {};
  const counts = { grams, dishes, lastMinute, noShopping, cleanDays };
  if (!Object.values(counts).every(isCount) || !isDay(nextDay)) return null;
  const known = BADGES.filter(({ id }) => isDay(badges?.[id])).map(({ id }) => [id, badges[id]]);
  return { ...counts, nextDay, badges: Object.fromEntries(known) };
}
