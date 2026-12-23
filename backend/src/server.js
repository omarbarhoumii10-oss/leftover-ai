import { createApp } from './app.js';

const port = Number(process.env.PORT) || 3001;
const geminiApiKey = process.env.GEMINI_API_KEY?.trim();

// Local only: the frontend reaches the API through the Vite proxy.
const server = createApp({ geminiApiKey }).listen(port, '127.0.0.1', (error) => {
  if (error) throw error;
  console.log(`API ready on http://localhost:${port}`);
  if (!geminiApiKey) console.log('No GEMINI_API_KEY in backend/.env: AI recipes are off.');
});

process.on('SIGTERM', () => server.close());
