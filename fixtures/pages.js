import { test as base } from '@playwright/test';

// Page objects keep locators and actions together for reuse.
class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.locator('#user-name');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}

// Inventory actions are reusable instead of repeated in every test.
class InventoryPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('.title');
    this.items = page.locator('.inventory_item');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async addToCartByName(productName) {
    const item = this.items.filter({ hasText: productName });
    await item.locator('button').click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}

export const test = base.extend({
  // Provides the LoginPage object to tests that request loginPage.
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  // Provides the InventoryPage object to tests that request inventoryPage.
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  // Runs login once in setup, then starts cart tests on the inventory page.
  loggedInPage: async ({ page, loginPage }, use) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await page.waitForURL(/inventory\.html/);
    await use(page);
  },
});
