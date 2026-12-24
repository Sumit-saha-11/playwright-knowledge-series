import { test, expect } from '@playwright/test';

/*
 * HOW TO RUN THIS FILE
 * ------------------------------------------------------------
 * Headless, all tags: npx playwright test tests/tags.spec.js --project=chromium
 * Headed, all tags:   npx playwright test tests/tags.spec.js --headed --project=chromium
 * Smoke only:         npx playwright test tests/tags.spec.js --grep @smoke --headed
 * Slow only:          npx playwright test tests/tags.spec.js --grep @slow --headed
 * Everything but slow:npx playwright test tests/tags.spec.js --grep-invert @slow --headed
 *
 * Tags select tests. @smoke is for fast important checks. @slow identifies
 * a longer workflow and test.slow() gives that test extra timeout.
 */

async function openApp(page) {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
}

test('smoke: opens the inventory page', { tag: '@smoke' }, async ({ page }) => {
  await openApp(page);
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
});

test('six products are shown', { tag: '@smoke' }, async ({ page }) => {
  await openApp(page);
  await expect(page.locator('.inventory_item')).toHaveCount(6);
});

test('locked out user sees an error', { tag: '@smoke' }, async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('locked_out_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Epic sadface: Sorry, this user has been locked out.')).toBeVisible();
});

test('add a product to the cart', async ({ page }) => {
  await openApp(page);
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});

test('remove from the cart', { tag: '@shop' }, async ({ page }) => {
  await openApp(page);
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.locator('.shopping_cart_link').click();
  await page.getByRole('button', { name: 'Remove' }).click();
  await expect(page.locator('.cart_item')).toHaveCount(0);
});

test('full checkout', { tag: ['@shop', '@slow'] }, async ({ page }) => {
  test.slow();
  await openApp(page);
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.locator('.shopping_cart_link').click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByPlaceholder('First Name').fill('Sumit');
  await page.getByPlaceholder('Last Name').fill('Saha');
  await page.getByPlaceholder('Zip/Postal Code').fill('700001');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page.getByText('Thank you for your order!')).toBeVisible();
});
