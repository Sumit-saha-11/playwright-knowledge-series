import { test, expect } from '@playwright/test';

async function openApp(page) {
  await page.goto('https://demo.playwright.dev/todomvc');
}

test('skip: this test does not run', async () => {
  test.skip(true, 'Skip this example when demonstrating annotations');
});

test.fixme('fixme: known problem, does not run', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');
});

test('fail: expected failure example', async () => {
  test.fail();
  expect(true).toBe(false);
});

test('slow: triple timeout example', async ({ page }) => {
  test.slow();
  await openApp(page);
  await expect(page).toHaveTitle(/TodoMVC/);
});

test('links a bug in the HTML report', {
  annotation: {
    type: 'issue',
    description: 'https://github.com/sumit-saha-11',
  },
}, async ({ page }) => {
  await openApp(page);
  await expect(page).toHaveTitle(/TodoMVC/);
});

// test.only('only: runs a single test', async ({ page }) => {
//   await openApp(page);
//   await expect(page).toHaveTitle(/TodoMVC/);
// });
