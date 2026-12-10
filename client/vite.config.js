import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// In development, send /api and /auth requests to the Express server on port 3000
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:3000',
      '/auth': 'http://localhost:3000',
    },
  },
  // Unit tests (Vitest + React Testing Library) — run with: npm test
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/tests/setup.js',
    include: ['src/**/*.test.{js,jsx}'],
  },
})
