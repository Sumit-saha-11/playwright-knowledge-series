import { test, expect } from '@playwright/test';

test.describe('Todo list', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
  });

  test('add a todo', { tag: '@smoke' }, async ({ page }) => {
    await page.getByRole('textbox').fill('Buy milk');
    await page.getByRole('textbox').press('Enter');

    await expect(page.getByText('Buy milk')).toBeVisible();
  });

  test('add two todos', { tag: '@smoke' }, async ({ page }) => {
    await page.getByRole('textbox').fill('Buy milk');
    await page.getByRole('textbox').press('Enter');
    await page.getByRole('textbox').fill('Pay bills');
    await page.getByRole('textbox').press('Enter');

    await expect(page.getByTestId('todo-title')).toHaveCount(2);
  });

  test('check page title', async ({ page }) => {
    await expect(page).toHaveTitle(/TodoMVC/);
  });
});
