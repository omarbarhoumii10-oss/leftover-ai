import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';

// Read here so that the key is found however the server is started, from any folder.
const envFile = fileURLToPath(new URL('../.env', import.meta.url));
if (existsSync(envFile)) process.loadEnvFile(envFile);

const port = Number(process.env.PORT) || 3001;
const geminiApiKey = process.env.GEMINI_API_KEY?.trim();
const geminiModel = process.env.GEMINI_MODEL?.trim() || undefined;

// Local only: the frontend reaches the API through the Vite proxy.
const server = createApp({ geminiApiKey, geminiModel }).listen(port, '127.0.0.1', (error) => {
  if (error) throw error;
  console.log(`API ready on http://localhost:${port}`);
  if (!geminiApiKey) console.log('No GEMINI_API_KEY in backend/.env: AI recipes are off.');
});

process.on('SIGTERM', () => server.close());
