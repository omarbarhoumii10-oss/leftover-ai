import express from 'express';

export function createApp({ geminiApiKey } = {}) {
  const app = express();
  app.use(express.json({ limit: '10kb' }));

  // Tells whether a key is set, never the key itself.
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', geminiConfigured: Boolean(geminiApiKey) });
  });

  return app;
}
