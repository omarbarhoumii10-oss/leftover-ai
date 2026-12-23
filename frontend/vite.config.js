import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Must match PORT in backend/.env
    proxy: { '/api': 'http://127.0.0.1:3001' },
  },
});
