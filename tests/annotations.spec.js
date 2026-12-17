import { test, expect } from '@playwright/test';

/*
 * HOW TO RUN THIS FILE
 * ------------------------------------------------------------
 * Headless: npx playwright test tests/annotations.spec.js --project=chromium
 * Headed:   npx playwright test tests/annotations.spec.js --headed --project=chromium
 * NPM:      npm run test:annotations
 *
 * This file teaches Playwright annotations while using Sauce Demo:
 * - test.skip(): this test is intentionally skipped.
 * - test.fixme(): this test is known to need work and does not run.
 * - test.fail(): the assertion is intentionally expected to fail.
 * - test.slow(): triple the normal timeout for this test.
 * - annotation: custom issue or report information.
 */

async function openApp(page) {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
}

test('skip: this test does not run', async () => {
  test.skip(true, 'Skip this example when demonstrating annotations');
});

test.fixme('fixme: known problem, does not run', async ({ page }) => {
  await openApp(page);
});

test('fail: expected failure example', async () => {
  test.fail();
  expect(true).toBe(false);
});

test('slow: triple timeout example', async ({ page }) => {
  test.slow();
  await openApp(page);
  await expect(page).toHaveURL(/inventory\.html/);
});

test('links a bug in the HTML report', {
  annotation: {
    type: 'issue',
    description: 'https://www.saucedemo.com/inventory.html',
  },
}, async ({ page }) => {
  await openApp(page);
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
});

// test.only('only: runs a single test', async ({ page }) => {
//   await openApp(page);
//   await expect(page).toHaveURL(/inventory\.html/);
// });
