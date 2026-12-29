// @ts-check
import { defineConfig } from '@playwright/test';

const headedMode = process.env.HEADED?.toLowerCase();
const headless = headedMode === 'false';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',

  /* Maximum time one test can run for. */
  timeout: 60000,
  expect: {
    timeout: 15000,
  },

  /* Run tests in files in parallel */
  fullyParallel: true,

  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,

  /* ALWAYS RETRY EXACTLY ONCE ON FAILURE */
  retries: 1,

  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,

  /* Generate browser, machine-readable, CI, and mergeable reports. */
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['json', { outputFile: 'reports/playwright-results.json' }],
    ['junit', { outputFile: 'reports/playwright-results.xml' }],
    ['blob', { outputDir: 'reports/blob-report' }],
    ['allure-playwright', { resultsDir: 'reports/allure-results' }],
    ['line'],
  ],

  /* Shared settings for all the projects below. */
  use: {
    headless,
    viewport: null,
    launchOptions: {
      args: ['--start-maximized'],
    },

    // Record a trace for every test run. Open it with:
    // npx playwright show-trace test-results\<test-name>\trace.zip
    trace: 'on',

    // The supplied setup uses trace: 'on'. To follow the lesson's retry-first
    // setup instead, replace trace: 'on' with trace: 'on-first-retry'.
    //
    // To keep a failure screenshot and failure video, add these use options:
    // screenshot: 'only-on-failure',
    // video: 'retain-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: {
        channel: 'chrome',
        viewport: null,
        launchOptions: {
          args: ['--start-maximized'],
        },
      },
    },
    {
      name: 'Google Chrome',
      use: {
        channel: 'chrome',
        viewport: null,
        launchOptions: {
          args: ['--start-maximized'],
        },
      },
    },
    {
      name: 'firefox',
      use: {
        browserName: 'firefox',
        viewport: null,
        launchOptions: {
          args: ['--start-maximized'],
        },
      },
    },
    {
      name: 'webkit',
      use: {
        browserName: 'webkit',
        viewport: null,
        launchOptions: {
          args: ['--start-maximized'],
        },
      },
    },
  ],
});
