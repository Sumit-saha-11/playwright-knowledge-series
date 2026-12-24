# Playwright Knowledge Series - Day 9

This branch contains the Day 9 Playwright examples for **Fixtures** using [Sauce Demo](https://www.saucedemo.com/).

The main branch contains the complete 30-day series overview and repository purpose. This branch focuses on one runnable topic using a beginner-friendly JavaScript fixture.

## Purpose

The examples help beginners reuse login setup and test dependencies. The custom fixture opens Sauce Demo, logs in, and provides the logged-in page to each test that requests it.

## Sauce Demo setup

Use the Sauce Demo practice app at `https://www.saucedemo.com/`.

The standard credentials are:

- Username: `standard_user`
- Password: `secret_sauce`

The supplied `playwright.config.js` runs the Chromium project using Chrome, opens the browser maximized, retries failed tests once, captures traces, and writes the HTML, JSON, JUnit, blob, and Allure reports.

## Day 9 topics

### What is a fixture?

A fixture is reusable setup or a ready-made test dependency. Playwright creates the fixture only for tests that request it by name.

### Custom fixture

The page objects and custom fixtures in `fixtures/pages.js`:

- Opens Sauce Demo.
- Enters `standard_user` and `secret_sauce`.
- Waits for the inventory page.
- Provides the logged-in page to the test.
- `loginPage` provides the reusable login page object.
- `inventoryPage` provides the reusable inventory page object.

### Built-in fixtures

- `page` provides a fresh browser tab for a test.
- `context` provides an isolated browser profile.
- `request` sends API requests without a browser.

## Project structure

```text
fixtures/
|-- fixtures/
|   `-- pages.js
|-- tests/
|   `-- sauce.spec.js
|-- .gitignore
|-- package.json
|-- package-lock.json
|-- playwright.config.js
`-- README.md
```

## Installation

```powershell
npm install
npx playwright install chrome
```

## Run tests

```powershell
npm test
npm run test:headed
npm run test:headless
```

### Direct Playwright commands

```powershell
npx playwright test
npx playwright test --headed
npx playwright test --project=chromium
npx playwright test tests/sauce.spec.js --project=chromium
```

## Example cases

`tests/sauce.spec.js` demonstrates:

- Logging in as a valid user and verifying six inventory items.
- Verifying the locked-out user error message.
- Adding a product with the logged-in fixture.
- Opening the cart and checking the added product.

## Try the fixture difference

Change a cart test from `{ loggedInPage, inventoryPage, page }` to use only `{ inventoryPage, page }`. The test no longer receives the logged-in setup, so it must navigate and log in itself before using the inventory page object.

## Reports

- HTML: `playwright-report/index.html`
- JSON: `reports/playwright-results.json`
- JUnit: `reports/playwright-results.xml`
- Blob: `reports/blob-report/`
- Allure: `reports/allure-results/`
- Test evidence: `test-results/`

## Author

- LinkedIn: https://www.linkedin.com/in/sumit-saha11
- GitHub: https://github.com/sumit-saha-11
