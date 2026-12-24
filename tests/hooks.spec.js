import { test, expect } from '@playwright/test';

/*
 * HOW TO RUN THIS FILE
 * ------------------------------------------------------------
 * Headless: npx playwright test tests/hooks.spec.js --project=chromium
 * Headed:   npx playwright test tests/hooks.spec.js --headed --project=chromium
 * NPM:      npm run test:hooks
 *
 * This file teaches:
 * - test.beforeAll() runs once before all tests in this describe block.
 * - test.beforeEach() runs before every test.
 * - test.afterEach() runs after every test.
 * - test.afterAll() runs once after all tests.
 */

// Hooks control setup and cleanup around tests.
test.describe('Sauce Demo hooks', () => {
  test.beforeAll(() => {
    console.log('beforeAll: run once before this group');
  });

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/', {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
  });

  test.afterEach(async ({ page }) => {
    await expect(page).toHaveURL(/.+/);
    console.log('afterEach: cleanup for the completed test');
  });

  test.afterAll(() => {
    console.log('afterAll: run once after this group');
  });

  test('shows the inventory after login', async ({ page }) => {
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

  test('adds a product to the cart', async ({ page }) => {
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.locator('.cart_item')).toHaveCount(1);
  });
});
