import express from 'express';
import { createGemini } from './recipes/gemini.js';
import { createMealdb } from './recipes/mealdb.js';
import { recipesRouter } from './recipes/route.js';

export function createApp({
  geminiApiKey,
  geminiModel,
  mealdb = createMealdb(),
  gemini = createGemini({ apiKey: geminiApiKey, model: geminiModel }),
} = {}) {
  const app = express();
  app.use(express.json({ limit: '10kb' }));

  // Tells whether a key is set, never the key itself.
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', geminiConfigured: Boolean(geminiApiKey) });
  });
  app.use('/api/recipes', recipesRouter({ mealdb, gemini }));

  return app;
}
