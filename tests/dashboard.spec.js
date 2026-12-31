import { test, expect } from '@playwright/test';

test.describe('saved user login', () => {
  test('opens the dashboard without showing a login step', async ({ page }) => {
    // The project loads user.json automatically, so this test starts logged in.
    await page.goto('#/dashboard/dash');

    await expect(page).toHaveURL(/dashboard\/dash/);
    await expect(page.getByRole('button', { name: 'Sign Out' })).toBeVisible();
    await expect(page.locator('#userEmail')).toHaveCount(0);
  });

  // This loop proves that many tests can reuse the same saved login.
  for (let check = 1; check <= 40; check += 1) {
    test(`dashboard check ${check} reuses the saved login`, async ({ page }) => {
      await page.goto('#/dashboard/dash');
      await expect(page).toHaveURL(/dashboard\/dash/);
      await expect(page.getByText('Automation Practice', { exact: true })).toBeVisible();
    });
  }
});
