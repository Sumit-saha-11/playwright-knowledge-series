import { test, expect } from '@playwright/test';

test('registration page shows the email field', async ({ page }) => {
  await page.goto('/client/#/auth/register');

  await expect(page.getByPlaceholder('email@example.com')).toBeVisible();
});
