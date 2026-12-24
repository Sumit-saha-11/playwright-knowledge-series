import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage.js';
import { createRegisterRows } from '../data/registerCases.js';

const registerUrl =
  process.env.REGISTER_URL ||
  'https://rahulshettyacademy.com/client/#/auth/register';
const password = process.env.PASSWORD || 'Test@1234';

const rows = createRegisterRows(password);

for (const row of rows) {
  test(row.case, async ({ page }) => {
    const registerPage = new RegisterPage(page);

    await registerPage.open(registerUrl);
    await registerPage.fill({
      ...row,
      password,
    });
    await registerPage.register();

    if (row.expected) {
      await expect(
        page.getByText(row.expected, { exact: false }),
      ).toBeVisible();
    } else {
      await expect(registerPage.ageCheckbox).not.toBeChecked();
      await expect(page).toHaveURL(/#\/auth\/register$/);
    }
  });
}
