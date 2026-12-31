import { test, expect } from '@playwright/test';

test.describe('login screen', () => {
  // Explicitly replace the project state with an empty state for this test.
  test.use({ storageState: { cookies: [], origins: [] } });

  test('keeps one explicit login test', async ({ page }) => {
    // Login-specific tests should still verify the real sign-in screen.
    await page.goto('#/auth/login');

    await expect(page.locator('#userEmail')).toBeVisible();
    await expect(page.locator('#userPassword')).toBeVisible();
  });
});
