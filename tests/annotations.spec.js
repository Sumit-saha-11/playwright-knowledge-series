import { test, expect } from '@playwright/test';

/*
 * HOW TO RUN THIS FILE
 * Headless: npx playwright test tests/annotations.spec.js --project=chromium
 * Headed:   npx playwright test tests/annotations.spec.js --headed --project=chromium
 */

async function openApp(page) {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
}

test('skip: this test does not run', async () => test.skip(true, 'Skip this example'));
test.fixme('fixme: known problem, does not run', async ({ page }) => page.goto('https://www.saucedemo.com/'));
test('fail: expected failure example', async () => { test.fail(); expect(true).toBe(false); });
test('slow: triple timeout example', async ({ page }) => {
  test.slow();
  await openApp(page);
  await expect(page).toHaveURL(/inventory\.html/);
});
