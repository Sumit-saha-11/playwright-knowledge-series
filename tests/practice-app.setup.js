import { test, expect } from '@playwright/test';

test('practice app registration page is ready', async ({ page }) => {
  await page.goto('/client/#/auth/register');

  await expect(page.getByRole('button', { name: 'Register' })).toBeVisible();
});
