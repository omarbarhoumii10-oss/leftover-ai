import { Router } from 'express';
import { AiError } from './gemini.js';
import { MealdbError } from './mealdb.js';
import { searchRecipes } from './search.js';

const MAX_FOODS = 40;

const isFood = (food) =>
  typeof food?.kind === 'string' &&
  food.kind.length <= 60 &&
  typeof food.name === 'string' &&
  food.name.length <= 40 &&
  /\p{L}/u.test(food.name) &&
  Number.isInteger(food.daysLeft) &&
  Number.isFinite(food.amount) &&
  food.amount > 0 &&
  food.amount <= 1000 &&
  typeof food.unit === 'string' &&
  /^\p{L}{1,20}$/u.test(food.unit);

const AI_STATUS = { 'ai-off': 503, 'ai-busy': 503, 'ai-quota': 429, 'ai-timeout': 504, 'ai-not-food': 422 };

const areFoods = (foods) =>
  Array.isArray(foods) && foods.length > 0 && foods.length <= MAX_FOODS && foods.every(isFood);

export function recipesRouter({ mealdb, gemini }) {
  const router = Router();

  router.post('/search', async (req, res) => {
    const foods = req.body?.foods;
    const noShopping = req.body?.noShopping ?? false;
    if (!areFoods(foods) || typeof noShopping !== 'boolean') return res.status(400).json({ error: 'invalid-foods' });
    // Food past its date is never cooked.
    const good = foods.filter((food) => food.daysLeft >= 0);
    try {
      return res.json(good.length ? await searchRecipes(good, mealdb, { noShopping }) : { recipes: [], hidden: 0 });
    } catch (error) {
      if (!(error instanceof MealdbError)) throw error;
      console.error(error.message, error.cause?.message ?? '');
      return res.status(502).json({ error: 'recipes-unavailable' });
    }
  });

  router.post('/ai', async (req, res) => {
    const foods = req.body?.foods;
    const good = areFoods(foods) ? foods.filter((food) => food.daysLeft >= 0) : [];
    if (good.length === 0) return res.status(400).json({ error: 'invalid-foods' });
    try {
      return res.json({ recipe: await gemini.recipe(good) });
    } catch (error) {
      if (!(error instanceof AiError)) throw error;
      if (error.code !== 'ai-off') console.error(`Gemini: ${error.message}`);
      return res.status(AI_STATUS[error.code] ?? 502).json({ error: error.code });
    }
  });

  return router;
}
