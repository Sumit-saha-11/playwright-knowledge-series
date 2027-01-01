import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 720 } });

test('the live registration page shows its main form', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/client/#/auth/register');

  await expect(page.getByRole('heading', { name: 'Register', exact: true })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'First Name' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Register', exact: true })).toBeVisible();
});

test('the live registration page can be scanned with axe', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/client/#/auth/register');

  const results = await new AxeBuilder({ page }).analyze();

  console.log(`Axe found ${results.violations.length} accessibility violations`);
  console.log(results.violations.map((item) => item.id));

  expect(results.violations).toEqual([]);
});
