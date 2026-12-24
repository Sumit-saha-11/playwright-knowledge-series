// @ts-check
import { defineConfig } from '@playwright/test';

const headedMode = process.env.HEADED?.toLowerCase();
// HEADED=false creates a headless run; all npm scripts set headed mode explicitly.
const headless = headedMode === 'false';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',

  /* Maximum time one test can run for. */
  timeout: 60000, //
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

  // Each reporter creates a different result format for a developer, team, or CI audience.
  reporter: [
    // Clickable report for manual review.
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    // Structured test data for scripts and dashboards.
    ['json', { outputFile: 'reports/playwright-results.json' }],
    // XML report that CI tools can read.
    ['junit', { outputFile: 'reports/playwright-results.xml' }],
    // Raw report files used when merging sharded runs.
    ['blob', { outputDir: 'reports/blob-report' }],
    // Rich report with history, charts, steps, and attachments.
    ['allure-playwright', { resultsDir: 'reports/allure-results' }],
    // Updates the terminal as tests run.
    ['line'],
    // Creates a simple pass/fail HTML report.
    ['./reporters/custom-reporter.js'],
  ],

  /* Shared settings for all the projects below. */
  use: {
    headless,
    viewport: null, // Allows the browser to fill the full monitor resolution
    launchOptions: {
      args: ['--start-maximized'], // Opens browser in maximized mode
    },
    trace: 'on',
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
