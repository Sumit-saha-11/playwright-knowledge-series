import { test, expect } from '@playwright/test';

/*
 * HOW TO RUN THIS FILE
 * ------------------------------------------------------------
 * Headless: npx playwright test tests/steps.spec.js --project=chromium
 * Headed:   npx playwright test tests/steps.spec.js --headed --project=chromium
 * Report:   npx playwright show-report
 */

async function login(page) {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory\.html/);
}

test('complete checkout using named steps', async ({ page }) => {
  // test.step makes this named part easy to find in the HTML report.
  await test.step('Login', async () => {
    await login(page);
  });

  await test.step('Add a product to the cart', async () => {
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });

  await test.step('Open the cart', async () => {
    await page.locator('.shopping_cart_link').click();
    await expect(page.locator('.cart_item')).toHaveCount(1);
  });

  await test.step('Checkout', async () => {
    await page.getByRole('button', { name: 'Checkout' }).click();

    // This is a nested step inside "Checkout".
    // box: true highlights this step if an action inside it fails.
    await test.step('Fill your details', async () => {
      await page.getByPlaceholder('First Name').fill('Sumit');
      await page.getByPlaceholder('Last Name').fill('Saha');
      await page.getByPlaceholder('Zip/Postal Code').fill('700001');
    }, { box: true });

    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Checkout: Overview')).toBeVisible();
    await page.getByRole('button', { name: 'Finish' }).click();
    await expect(page.getByText('Thank you for your order!')).toBeVisible();
  });
});
