import { test } from '@playwright/test';

test('an ambiguous locator does not retry', async ({ page }) => {
  await page.setContent('<button>Save</button><button>Save</button>');
  await page.getByRole('button', { name: 'Save' }).click();
});
