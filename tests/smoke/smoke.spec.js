import { test, expect } from '@playwright/test';

const registerUrl = 'https://rahulshettyacademy.com/client/#/auth/register';

test('register page opens', { tag: '@smoke' }, async ({ page }) => {
  await page.goto(registerUrl);

  await expect(page.getByRole('heading', { name: 'Register', exact: true })).toBeVisible();
});

test('email box is shown', { tag: '@smoke' }, async ({ page }) => {
  await page.goto(registerUrl);

  await expect(page.locator('#userEmail')).toBeVisible();
});
