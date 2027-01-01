import { test, expect } from '@playwright/test';

// This is the practice page used only to open a real web page.
const URL = 'https://rahulshettyacademy.com/client/#/auth/register';

// Both tests below use the same account resource, so they run in order.
test.describe('account lock example', () => {
  // Serial mode stops the next test from starting before the first test finishes.
  test.describe.configure({ mode: 'serial' });

  test('change name', async ({ page }) => {
    await page.goto(URL);

    // Keep the page open for a few seconds, as shown in the Day 22 lesson.
    await page.waitForTimeout(3000);

    // Check that the practice page loaded.
    await expect(page).toHaveTitle(/Let's Shop/);
  });

  test('change password', async ({ page }) => {
    await page.goto(URL);

    // Keep the page open for a few seconds, as shown in the Day 22 lesson.
    await page.waitForTimeout(3000);

    // Check that the practice page loaded.
    await expect(page).toHaveTitle(/Let's Shop/);
  });
});
