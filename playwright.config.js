// @ts-check
import { defineConfig } from '@playwright/test';

const headedMode = process.env.HEADED?.toLowerCase();
const headless = headedMode === 'false';
const baseURL = process.env.BASE_URL || 'https://www.saucedemo.com/';

export default defineConfig({
  testDir: './tests',
  timeout: 60000,
  expect: { timeout: 15000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 1,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['json', { outputFile: 'reports/playwright-results.json' }],
    ['junit', { outputFile: 'reports/playwright-results.xml' }],
    ['blob', { outputDir: 'reports/blob-report' }],
    ['allure-playwright', { resultsDir: 'reports/allure-results' }],
    ['line'],
  ],
  use: {
    headless,
    viewport: null,
    launchOptions: { args: ['--start-maximized'] },
    baseURL,
    ignoreHTTPSErrors: true,
    trace: 'on',
  },
  projects: [{
    name: 'chromium',
    use: {
      channel: 'chrome',
      viewport: null,
      launchOptions: { args: ['--start-maximized'] },
    },
  }],
});
