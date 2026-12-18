import { test, expect } from '@playwright/test';

async function login(page) {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory\.html/);
}

test('attach a screenshot, text, and local file', async ({ page }, testInfo) => {
  await test.step('Login', async () => {
    await login(page);
  });

  await test.step('Add a product and open the cart', async () => {
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await page.locator('.shopping_cart_link').click();
    await expect(page.locator('.cart_item')).toHaveCount(1);
  });

  // Screenshot attachment.
  await testInfo.attach('cart-page', {
    body: await page.screenshot(),
    contentType: 'image/png',
  });

  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByPlaceholder('First Name').fill('Sumit');
  await page.getByPlaceholder('Last Name').fill('Saha');
  await page.getByPlaceholder('Zip/Postal Code').fill('700001');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page.getByText('Thank you for your order!')).toBeVisible();

  // Text attachment.
  await testInfo.attach('order-note', {
    body: 'Order placed by standard_user.',
    contentType: 'text/plain',
  });

  // Local-file attachment.
  await testInfo.attach('invoice', {
    path: 'files/invoice.txt',
    contentType: 'text/plain',
  });

  // Final screenshot attachment.
  await testInfo.attach('confirmation-page', {
    body: await page.screenshot(),
    contentType: 'image/png',
  });
});

test('remove a product and attach the empty-cart screenshot', async ({ page }, testInfo) => {
  await test.step('Login', async () => {
    await login(page);
  });

  await test.step('Add and remove a product', async () => {
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await page.locator('.shopping_cart_link').click();

    // Change Remove to Delete for an intentional report failure.
    await page.getByRole('button', { name: 'Remove' }).click();
    await expect(page.locator('.cart_item')).toHaveCount(0);
  });

  await testInfo.attach('empty-cart', {
    body: await page.screenshot(),
    contentType: 'image/png',
  });
});
