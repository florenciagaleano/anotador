import { defineConfig } from '@playwright/test';

// Pruebas de pantallas: abren lo que se publica (`out/`) en muchos tamaños. Antes: `npm run build`.
export default defineConfig({
  testDir: 'pantallas',
  testMatch: '*.spec.ts',
  globalTeardown: './pantallas/galeria.ts',
  outputDir: 'test-results',
  fullyParallel: true,
  forbidOnly: true,
  workers: 3,
  timeout: 60_000,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://127.0.0.1:4173',
    channel: 'chrome', // El Chrome instalado: en la compu y en GitHub ya viene.
    serviceWorkers: 'block',
    locale: 'es-AR',
    reducedMotion: 'reduce',
  },
  webServer: { command: 'node pantallas/servir.mjs', url: 'http://127.0.0.1:4173', reuseExistingServer: false },
});
