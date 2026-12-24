import { addDays, daysBetween, isDay } from './dates.js';
import { isExpired, isUrgent } from './freshness.js';

// The kitchen holds the foods in the fridge, the ids of those in the basket, and the ids already in the pot.
// Whatever is in the pot is also in the basket.

const SAMPLE = [
  ['tomato', 'Tomato', 2, 'piece', 0],
  ['eggs', 'Egg', 2, 'piece', 3],
  ['cheese', 'Cheese', 0.5, 'block', 7],
  ['rice', 'Cooked rice', 1, 'bowl', 0],
  ['onion', 'Onion', 1, 'piece', 5],
  ['chicken', 'Chicken', 1, 'drumstick', 1],
  ['pasta', 'Pasta', 0.5, 'bag', 90],
  ['spinach', 'Spinach', 1, 'handful', 0],
  ['carrot', 'Carrot', 3, 'piece', 7],
  ['mushroom', 'Mushroom', 4, 'piece', 1],
];

export function sampleKitchen(today) {
  const foods = SAMPLE.map(([kind, name, amount, unit, days], i) => ({
    id: i + 1,
    kind,
    name,
    amount,
    unit,
    useBy: addDays(today, days),
    sample: true,
  }));
  return { foods, basket: [], pot: [] };
}

// Never added to a sample: only the food of the player counts in the impact.
function addFood(kitchen, food) {
  const same = kitchen.foods.find(
    (f) => !f.sample && f.kind === food.kind && f.unit === food.unit && f.useBy === food.useBy,
  );
  const id = same?.id ?? Math.max(0, ...kitchen.foods.map((f) => f.id)) + 1;
  const foods = same
    ? kitchen.foods.map((f) => (f === same ? { ...f, amount: f.amount + food.amount } : f))
    : [...kitchen.foods, { ...food, id }];
  return { ...kitchen, foods, basket: kitchen.basket.includes(id) ? kitchen.basket : [...kitchen.basket, id] };
}

function keepFoods(kitchen, keep) {
  const foods = kitchen.foods.filter(keep);
  const kept = (id) => foods.some((f) => f.id === id);
  return { foods, basket: kitchen.basket.filter(kept), pot: kitchen.pot.filter(kept) };
}

const without = (ids, id) => ids.filter((x) => x !== id);

export function kitchenReducer(kitchen, action) {
  switch (action.type) {
    case 'toggle':
      return kitchen.basket.includes(action.id)
        ? { ...kitchen, basket: without(kitchen.basket, action.id), pot: without(kitchen.pot, action.id) }
        : { ...kitchen, basket: [...kitchen.basket, action.id] };
    case 'pick':
      return { ...kitchen, basket: [...new Set([...kitchen.basket, ...action.ids])] };
    case 'putInPot':
      return kitchen.basket.includes(action.id) && !kitchen.pot.includes(action.id)
        ? { ...kitchen, pot: [...kitchen.pot, action.id] }
        : kitchen;
    case 'takeOutOfPot':
      return { ...kitchen, pot: without(kitchen.pot, action.id) };
    case 'add':
      return addFood(kitchen, action.food);
    case 'remove':
      return keepFoods(kitchen, (f) => f.id !== action.id);
    case 'clearSample':
      return keepFoods(kitchen, (f) => !f.sample);
    case 'fillSample':
      return sampleKitchen(action.today);
    default:
      throw new Error(`Unknown kitchen action: ${action.type}`);
  }
}

// Sorts the fridge by use-by date. Food past its date never counts as in the basket.
export function viewKitchen({ foods, basket, pot }, today) {
  const all = foods
    .map((food) => ({ ...food, daysLeft: daysBetween(today, food.useBy) }))
    .sort((a, b) => a.daysLeft - b.daysLeft);
  const good = all.filter((f) => !isExpired(f.daysLeft));
  const pick = (ids) => ids.map((id) => good.find((f) => f.id === id)).filter(Boolean);
  return {
    urgent: good.filter((f) => isUrgent(f.daysLeft)),
    later: good.filter((f) => !isUrgent(f.daysLeft)),
    expired: all.filter((f) => isExpired(f.daysLeft)),
    basket: pick(basket),
    pot: pick(pot),
    hasSample: foods.some((f) => f.sample),
  };
}

const isFood = (f) =>
  Number.isInteger(f?.id) &&
  typeof f.kind === 'string' &&
  typeof f.name === 'string' &&
  typeof f.unit === 'string' &&
  f.amount > 0 &&
  isDay(f.useBy);

// Reads a saved kitchen. Returns null if it is missing or damaged.
export function parseKitchen(text) {
  try {
    // Kitchens saved before the pot existed have no `pot`.
    const { foods, basket, pot = [] } = JSON.parse(text);
    if (!foods.every(isFood) || !Array.isArray(basket) || !Array.isArray(pot)) return null;
    const inBasket = basket.filter((id) => foods.some((f) => f.id === id));
    return { foods, basket: inBasket, pot: pot.filter((id) => inBasket.includes(id)) };
  } catch {
    return null;
  }
}
