import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  outputDir: './tmp/results',
  workers: 3,
  timeout: 60000,
  use: {
    baseURL: process.env.QA_URL || 'http://127.0.0.1:4173/',
    reducedMotion: 'reduce',
    screenshot: 'only-on-failure',
    actionTimeout: 7000,
    navigationTimeout: 20000,
  },
  projects: ['chromium', 'firefox', 'webkit'].map(browserName => ({ name: browserName, use: { browserName } })),
})
