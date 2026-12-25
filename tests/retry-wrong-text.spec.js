import { expect, test } from '@playwright/test';

test('wrong text does not retry', async ({ page }) => {
  await page.setContent('<h1>Welcome</h1>');
  await expect(page.getByRole('heading')).toHaveText('Dashboard', { timeout: 100 });
});
