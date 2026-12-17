import { test, expect } from '@playwright/test';

// Hooks control setup and cleanup around tests.
test.describe('TodoMVC hooks', () => {
  test.beforeAll(() => {
    console.log('beforeAll: run once before this group');
  });

  test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc', {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });
  });

  test.afterEach(async ({ page }) => {
    await expect(page).toHaveURL(/.+/);
    console.log('afterEach: cleanup for the completed test');
  });

  test.afterAll(() => {
    console.log('afterAll: run once after this group');
  });

  test('opens the TodoMVC app', async ({ page }) => {
    await expect(page).toHaveTitle(/TodoMVC/);
    await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();
  });

  test('adds a todo', async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Learn Playwright hooks');
    await input.press('Enter');
    await expect(page.getByText('Learn Playwright hooks')).toBeVisible();
  });
});
