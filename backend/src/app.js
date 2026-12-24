import express from 'express';
import { createMealdb } from './recipes/mealdb.js';
import { recipesRouter } from './recipes/route.js';

export function createApp({ geminiApiKey, mealdb = createMealdb() } = {}) {
  const app = express();
  app.use(express.json({ limit: '10kb' }));

  // Tells whether a key is set, never the key itself.
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', geminiConfigured: Boolean(geminiApiKey) });
  });
  app.use('/api/recipes', recipesRouter(mealdb));

  return app;
}
