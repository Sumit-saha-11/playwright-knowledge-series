import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test('logs in with the standard Sauce Demo account', async ({ page }) => {
  // Open the practice app before creating and using the page object.
  await page.goto('https://www.saucedemo.com/');

  // The page object owns the locators and login actions used by this test.
  const loginPage = new LoginPage(page);
  await loginPage.login('standard_user', 'secret_sauce');

  // Assertions stay in the test so the expected result is easy to see.
  await expect(page).toHaveURL(/inventory/);
  await expect(page).toHaveTitle('Swag Labs');
});
