import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In local dev, VITE_API_URL can override the backend on :5000. It is a PUBLIC
// value by design; production API calls use the Vercel same-origin rewrite.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5500,
    proxy: {
      '/api': {
        target: process.env.VITE_API_URL || 'http://localhost:5000',
        changeOrigin: true
      }
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});
