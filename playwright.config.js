// @ts-check
import { defineConfig, devices } from '@playwright/test';

const headedMode = process.env.HEADED?.toLowerCase();
const headless = headedMode === 'false';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  timeout: 60000, //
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
    trace: 'on',
  },
  projects: [{
    name: 'chromium',
    use: {
      channel: 'chrome',
      viewport: null,
      launchOptions: { args: ['--start-maximized'] },
    },
  },
  // { name: 'Google Chrome', use: { channel: 'chrome', viewport: null, launchOptions: { args: ['--start-maximized'] } } },
  // { name: 'firefox', use: { browserName: 'firefox', viewport: null, launchOptions: { args: ['--start-maximized'] } } },
  // { name: 'webkit', use: { ...devices['Desktop Safari'], viewport: null, launchOptions: { args: ['--start-maximized'] } } },
  ],
});
