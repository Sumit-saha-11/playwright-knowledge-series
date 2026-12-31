// @ts-check
import 'dotenv/config';
import { defineConfig } from '@playwright/test';

const headedMode = process.env.HEADED?.toLowerCase();
// Default to headless. Set HEADED=true only when a headed run is requested.
const headless = headedMode !== 'true';
const authDirectory = 'playwright/.auth';
const userState = `${authDirectory}/user.json`;
const adminState = `${authDirectory}/admin.json`;

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  testIgnore: 'auth.setup.js',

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
    baseURL: 'https://rahulshettyacademy.com/client/',
    viewport: null, // Allows the browser to fill the full monitor resolution
    launchOptions: {
      args: ['--start-maximized'], // Opens browser in maximized mode
    },
    trace: 'on',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'setup',
      // Run auth.setup.js once before browser projects that depend on it.
      testMatch: 'auth.setup.js',
      testIgnore: [],
    },
    {
      name: 'chromium',
      // Setup creates the saved state before these tests are scheduled.
      dependencies: ['setup'],
      use: {
        channel: 'chrome',
        viewport: null,
        storageState: userState,
        launchOptions: {
          args: ['--start-maximized'],
        },
      },
    },
    {
      name: 'firefox',
      dependencies: ['setup'],
      use: {
        browserName: 'firefox',
        viewport: null,
        storageState: userState,
        launchOptions: {
          args: ['--start-maximized'],
        },
      },
    },
    {
      name: 'webkit',
      dependencies: ['setup'],
      use: {
        browserName: 'webkit',
        viewport: null,
        storageState: userState,
      },
    },
  ],
});

export { adminState, userState };
