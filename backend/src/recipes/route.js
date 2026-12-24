import { Router } from 'express';
import { MealdbError } from './mealdb.js';
import { searchRecipes } from './search.js';

const MAX_FOODS = 40;

const isFood = (food) =>
  typeof food?.kind === 'string' &&
  food.kind.length <= 60 &&
  typeof food.name === 'string' &&
  food.name.length <= 40 &&
  /\p{L}/u.test(food.name) &&
  Number.isInteger(food.daysLeft);

export function recipesRouter(mealdb) {
  const router = Router();

  router.post('/search', async (req, res) => {
    const foods = req.body?.foods;
    if (!Array.isArray(foods) || foods.length === 0 || foods.length > MAX_FOODS || !foods.every(isFood)) {
      return res.status(400).json({ error: 'invalid-foods' });
    }
    // Food past its date is never cooked.
    const good = foods.filter((food) => food.daysLeft >= 0);
    try {
      return res.json({ recipes: good.length ? await searchRecipes(good, mealdb) : [] });
    } catch (error) {
      if (!(error instanceof MealdbError)) throw error;
      console.error(error.message, error.cause?.message ?? '');
      return res.status(502).json({ error: 'recipes-unavailable' });
    }
  });

  return router;
}
