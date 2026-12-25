import { expect, test } from '@playwright/test';

test('the registration page shows its Register button', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/client/#/auth/register');

  const registerButton = page.getByRole('button', { name: 'Register' });
  // Wait for the button to appear instead of using a fixed sleep.
  await expect(registerButton).toBeVisible();
});
