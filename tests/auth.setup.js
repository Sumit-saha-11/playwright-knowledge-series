import { test, expect } from '@playwright/test';
import { adminState, userState } from '../playwright.config.js';

// Each item describes one account and the file that will hold its saved login.
const users = [
  { name: 'user', email: process.env.USER_EMAIL, password: process.env.USER_PASS, state: userState },
  { name: 'admin', email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASS, state: adminState },
];

test('create saved login state for each practice account', async ({ browser }) => {
  test.setTimeout(120000);

  for (const user of users) {
    // Fail clearly when a required credential is missing from the local .env file.
    expect(user.email, `${user.name} email is missing`).toBeTruthy();
    expect(user.password, `${user.name} password is missing`).toBeTruthy();

    // A fresh context prevents one account's login data from leaking into another.
    const context = await browser.newContext();
    const page = await context.newPage();

    // Perform the real login once for this account.
    await page.goto('#/auth/login');
    await page.locator('#userEmail').fill(user.email);
    await page.locator('#userPassword').fill(user.password);
    await page.locator('#login').click();

    await expect(page).toHaveURL(/dashboard\/dash/);
    await expect(page.getByRole('button', { name: 'Sign Out' })).toBeVisible();

    // Save cookies and local storage; later tests can restore this exact state.
    await context.storageState({ path: user.state });
    await context.close();
  }
});
