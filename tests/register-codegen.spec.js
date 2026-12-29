import { test, expect } from '@playwright/test';

test('register form accepts typing', async ({ page }) => {
  await page.goto('/client/#/auth/register');

  const firstName = page.getByPlaceholder('First Name');
  await firstName.fill('Test');
  await page.getByPlaceholder('Last Name').fill('User');
  await page.getByPlaceholder('email@example.com').fill('test@example.com');
  await page.getByRole('checkbox').check();

  await expect(firstName).toHaveValue('Test');
  await expect(page.getByPlaceholder('Last Name')).toHaveValue('User');
  await expect(page.getByPlaceholder('email@example.com')).toHaveValue('test@example.com');
  await expect(page.getByRole('checkbox')).toBeChecked();
});
