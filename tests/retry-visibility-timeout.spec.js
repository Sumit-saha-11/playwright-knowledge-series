import { expect, test } from '@playwright/test';

test('a visibility timeout gets one retry', async ({ page }) => {
  await page.setContent('<h1>Welcome</h1>');
  await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible({ timeout: 100 });
});
