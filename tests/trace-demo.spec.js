import { expect, test } from '@playwright/test';

test('registration page shows the Register button', async ({ page }) => {
  // The URL is kept in this spec so each test controls where it starts.
  await page.goto('https://rahulshettyacademy.com/client/#/auth/register');

  // This role locator finds the button by its accessible name.
  // Change "Register" to "Submit" to create a locator mismatch.
  // The first attempt fails, the configured retry runs again, and the trace
  // records the action and the error for inspection.
  await expect(page.getByRole('button', { name: 'Register' })).toBeVisible();

  // Add a screenshot at an important step when you need a single page image:
  // await page.screenshot({ path: 'test-results/register-page.png' });
});
