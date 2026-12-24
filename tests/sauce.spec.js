import { expect } from '@playwright/test';
import { test } from '../fixtures/pages.js';

test.describe('Sauce Demo - login', () => {
  // Page-object fixtures provide actions and locators without setup code in the test.
  test('valid user can log in and see products', async ({ loginPage, inventoryPage, page }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('locked out user sees an error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('locked_out_user', 'secret_sauce');

    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out');
  });
});

test.describe('Sauce Demo - cart (uses logged-in fixture)', () => {
  // loggedInPage performs login setup before this test starts.
  test('add a product to the cart', async ({ loggedInPage, inventoryPage }) => {
    await inventoryPage.addToCartByName('Sauce Labs Backpack');

    await expect(inventoryPage.cartLink).toHaveText('1');
  });

  test('added product appears in the cart', async ({ loggedInPage, inventoryPage, page }) => {
    await inventoryPage.addToCartByName('Sauce Labs Bike Light');
    await inventoryPage.openCart();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Bike Light');
  });
});
