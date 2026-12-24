import { expect, test } from '@playwright/test';

// This public registration page is the practice app used by the Day 13 lesson.
const registerUrl = 'https://rahulshettyacademy.com/client/#/auth/register';

test.beforeEach(async ({ page }) => {
  // Open the practice page before every independent test.
  await page.goto(registerUrl);
});

test('register page is ready', async ({ page }) => {
  await expect(page).toHaveURL(/#\/auth\/register/);
  await expect(page.getByText('Register', { exact: true }).first()).toBeVisible();
});

test('email input is shown', async ({ page }) => {
  await expect(page.locator('input[type="email"]').first()).toBeVisible();
});

test('password input is shown', async ({ page }) => {
  await expect(page.locator('input[type="password"]').first()).toBeVisible();
});

test('phone number input accepts practice text', async ({ page }) => {
  const phoneInput = page.getByPlaceholder('enter your number');
  await expect(phoneInput).toBeVisible();
  // Use sample text only; this lesson does not submit or create an account.
  await phoneInput.fill('12');
  await phoneInput.blur();
  await expect(phoneInput).toHaveValue('12');
});
