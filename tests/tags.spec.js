import { test, expect } from '@playwright/test';

async function openApp(page) {
  await page.goto('https://demo.playwright.dev/todomvc');
}

test('smoke: opens TodoMVC', { tag: '@smoke' }, async ({ page }) => {
  await openApp(page);
  await expect(page).toHaveTitle(/TodoMVC/);
  await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();
});

test('smoke: adds a todo', { tag: '@smoke' }, async ({ page }) => {
  await openApp(page);
  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill('Tagged smoke test');
  await input.press('Enter');
  await expect(page.getByText('Tagged smoke test')).toBeVisible();
});

test('slow: completes and clears a todo', { tag: '@slow' }, async ({ page }) => {
  test.slow();
  await openApp(page);
  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill('Remove me');
  await input.press('Enter');
  await page.locator('.todo-list .toggle').check();
  await page.getByRole('button', { name: 'Clear completed' }).click();
  await expect(page.getByText('Remove me')).toHaveCount(0);
});
