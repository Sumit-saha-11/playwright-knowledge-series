import { test, expect } from '@playwright/test';

const registerUrl = 'https://rahulshettyacademy.com/client/#/auth/register';

test('phone error is shown', { tag: '@regression' }, async ({ page }) => {
  await page.goto(registerUrl);

  const phone = page.locator('#userMobile');
  await phone.fill('not-a-phone-number');
  await phone.blur();

  await expect(phone).toHaveClass(/ng-invalid/);
});

test('password mismatch error is shown', { tag: '@regression' }, async ({ page }) => {
  await page.goto(registerUrl);

  const password = page.locator('#userPassword');
  const confirmation = page.locator('#confirmPassword');

  await password.fill('Practice123');
  await confirmation.fill('Different123');
  await confirmation.blur();

  await expect(password).toHaveClass(/ng-valid/);
  await expect(confirmation).toHaveClass(/ng-invalid/);
});
