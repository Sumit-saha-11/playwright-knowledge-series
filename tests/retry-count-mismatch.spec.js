import { expect, test } from '@playwright/test';

test('a count mismatch does not retry', async ({ page }) => {
  await page.setContent('<li>One item</li>');
  await expect(page.getByRole('listitem')).toHaveCount(2, { timeout: 100 });
});
