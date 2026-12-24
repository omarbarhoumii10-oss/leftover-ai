import { unitGrams } from '../../../shared/catalog.js';
import { addDish, countDays, newImpact, parseImpact } from './impact.js';
import { kitchenReducer, parseKitchen, sampleKitchen, viewKitchen } from './kitchen.js';
import { takeFood } from './waste.js';

// The game is the kitchen, the impact, and the last dish cooked while it can still be undone.
// They are saved together, so the fridge and the total always agree.

// Leftovers of a unit: below this, there is nothing worth keeping.
const CRUMBS = 0.05;

// Takes the cooked food out of the fridge and empties the pot.
function emptyPot({ foods, basket, pot }, taken) {
  const left = foods.map((food) => {
    const used = taken.find((t) => t.food.id === food.id);
    if (!used) return food;
    // Rounded down, so that no gram can be saved twice.
    const amount = Math.floor((food.amount - used.grams / unitGrams(food)) * 100 + 1e-6) / 100;
    return { ...food, amount: amount < CRUMBS ? 0 : amount };
  });
  const kept = left.filter((f) => f.amount > 0);
  const inFridge = (id) => kept.some((f) => f.id === id);
  return { foods: kept, basket: basket.filter((id) => inFridge(id) && !pot.includes(id)), pot: [] };
}

function cook(game, { recipe, noShopping, today }) {
  const { pot } = viewKitchen(game.kitchen, today);
  // A second click, or a pot changed meanwhile: this dish cannot be cooked.
  if (recipe.uses.length === 0 || !recipe.uses.every((kind) => pot.some((f) => f.kind === kind))) return game;
  const { taken, unsure } = takeFood(recipe, pot);
  const impact = addDish(game.impact, { taken, noShopping: noShopping && recipe.noShopping, today });
  return {
    kitchen: emptyPot(game.kitchen, taken),
    impact,
    last: {
      recipe,
      grams: impact.grams - game.impact.grams,
      hasSample: taken.some(({ food }) => food.sample),
      unsure: unsure.map((f) => f.name),
      badges: Object.keys(impact.badges).filter((id) => !game.impact.badges[id]),
      before: { kitchen: game.kitchen, impact: game.impact },
    },
  };
}

const withDays = (game, today) => ({ ...game, impact: countDays(game.impact, game.kitchen.foods, today) });

// Every action carries `today`.
export function gameReducer(saved, action) {
  if (action.type === 'load') return parseGame(action.text, action.today);
  const game = withDays(saved, action.today);
  switch (action.type) {
    case 'day':
      return game;
    case 'cook':
      return cook(game, action);
    case 'undoCook':
      return game.last ? withDays({ ...game.last.before, last: null }, action.today) : game;
    default: {
      const kitchen = kitchenReducer(game.kitchen, action);
      // Once the kitchen has changed, going back would lose the change.
      return kitchen === game.kitchen ? game : withDays({ ...game, kitchen, last: null }, action.today);
    }
  }
}

const isRecipe = (r) => typeof r?.name === 'string' && Array.isArray(r.uses) && typeof r.id === 'string';

function parseLast(last) {
  const kitchen = parseKitchen(JSON.stringify(last?.before?.kitchen ?? null));
  const impact = parseImpact(last?.before?.impact);
  const lists = [last?.unsure, last?.badges].every(Array.isArray);
  if (!kitchen || !impact || !lists || !isRecipe(last.recipe) || !Number.isInteger(last.grams)) return null;
  return { ...last, before: { kitchen, impact } };
}

// Reads a saved game. A damaged part starts again without taking the others with it.
export function parseGame(text, today) {
  let saved = null;
  try {
    saved = JSON.parse(text);
  } catch {
    // Starts again below.
  }
  const kitchen = parseKitchen(text) ?? sampleKitchen(today);
  const impact = parseImpact(saved?.impact) ?? newImpact(today);
  return withDays({ kitchen, impact, last: parseLast(saved?.last) }, today);
}

export const writeGame = ({ kitchen, impact, last }) => JSON.stringify({ ...kitchen, impact, last });
