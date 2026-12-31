import { test, expect } from '@playwright/test';
import { adminState } from '../playwright.config.js';

test.describe('second practice account', () => {
  // Override the default user state for this describe block only.
  test.use({ storageState: adminState });

  test('uses the admin example saved state', async ({ page }) => {
    // No login actions are needed because admin.json restores that account.
    await page.goto('#/dashboard/dash');

    await expect(page).toHaveURL(/dashboard\/dash/);
    await expect(page.getByRole('button', { name: 'Sign Out' })).toBeVisible();
  });
});
