import { test, expect } from '@playwright/test';

/*
 * HOW TO RUN THIS FILE
 * ------------------------------------------------------------
 * Headless: npx playwright test tests/organize.spec.js --project=chromium
 * Headed:   npx playwright test tests/organize.spec.js --headed --project=chromium
 * Smoke only: npx playwright test tests/organize.spec.js --grep @smoke --headed
 *
 * This file shows how test.describe and test.beforeEach organize reusable
 * login setup, while tags identify which tests belong to the smoke suite.
 */

test.describe('Sauce Demo organized tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
  });

  test('login opens the products page', { tag: '@smoke' }, async ({ page }) => {
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

  test('six products are shown', { tag: '@smoke' }, async ({ page }) => {
    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });

  test('adds a product to the cart', { tag: '@smoke' }, async ({ page }) => {
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });
});
