import { test, expect } from '@playwright/test';

// This is the practice page used only to open a real web page.
const URL = 'https://rahulshettyacademy.com/client/#/auth/register';

// This test is independent, so it can run in parallel with test two.
test('test one', async ({ page }) => {
  await page.goto(URL);

  // Keep the page open for a few seconds, as shown in the Day 22 lesson.
  await page.waitForTimeout(3000);

  // Check that the practice page loaded.
  await expect(page).toHaveTitle(/Let's Shop/);
});

// This test also has its own page and its own browser context.
test('test two', async ({ page }) => {
  await page.goto(URL);

  // Keep the page open for a few seconds, as shown in the Day 22 lesson.
  await page.waitForTimeout(3000);

  // Check that the practice page loaded.
  await expect(page).toHaveTitle(/Let's Shop/);
});
