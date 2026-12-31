# Playwright Knowledge Series - Day 21: Login Once, Roles and Passkeys

This lesson teaches **Log In Once** for the 30-day Playwright 0 to Expert LinkedIn series. The examples use the Rahul Shetty Academy practice application and show how to save a successful login and reuse it across tests.

## Purpose

Logging in before every test is slow and repeats work that does not belong to the test itself. This lesson uses Playwright setup projects and `storageState` to log in once, save browser cookies and local storage, and let later tests start from an authenticated page.

The examples use simple JavaScript, clear locators, and a small beginner-friendly scope.

## Practice app

The PDF demo application is:

`https://rahulshettyacademy.com/client/#/auth/login`

Create your own practice accounts through the app's Register screen. The lesson uses only those accounts and practice data.

## Day 21 topics

### Storage state

- `context.storageState({ path })` saves browser cookies and local storage.
- A saved state lets a later test open the app already logged in.
- `storageState` is configured in a browser project or supplied to a test.
- Saved authentication files should not be committed.

### Setup project

- `tests/auth.setup.js` performs login before the browser tests.
- The setup project has its own `testMatch`.
- Browser projects declare `dependencies: ['setup']`.
- Setup runs once for the test run, while the dashboard tests reuse the saved state.

### Roles and accounts

- `user.json` represents the normal practice account.
- `admin.json` represents the second practice account in this example.
- The public practice app does not expose a real administrator role, so this second account demonstrates separate account state rather than an application-specific admin permission.
- Read-only tests should use separate accounts when the tests change shared data.

### Empty state and login tests

- `test.use({ storageState: { cookies: [], origins: [] } })` starts a test with no saved login.
- Keep one or two tests for the login screen itself.
- Do not delete the login test simply because other tests reuse authentication.

### Private credentials

Credentials are loaded from a local `.env` file. Never put real passwords in source code or commit `.env`.

## Project structure

```text
Day 21/
|-- .env.example
|-- .gitignore
|-- package.json
|-- playwright.config.js
|-- README.md
|-- playwright/
|   `-- .auth/
|       |-- user.json
|       `-- admin.json
`-- tests/
    |-- auth.setup.js
    |-- dashboard.spec.js
    |-- admin.spec.js
    `-- login.spec.js
```

The `playwright/.auth/` files are generated locally and ignored by Git.

## Installation

```powershell
npm install
npx playwright install chrome firefox webkit
```

Create one local `.env` file, add the practice account credentials shown below, and keep `.env` private.

```dotenv
USER_EMAIL=user@example.com
USER_PASS=replace-with-your-practice-password
ADMIN_EMAIL=admin@example.com
ADMIN_PASS=replace-with-your-practice-password
```

The example app must allow registration for the accounts used in `.env`.

## Run tests

The setup project logs in and creates both saved states before browser tests run.

### Chromium / Google Chrome

```powershell
npm run test:day21:chromium:headless
npm run test:day21:chromium:headed
```

### Firefox

```powershell
npm run test:day21:firefox:headless
npm run test:day21:firefox:headed
```

### WebKit

```powershell
npm run test:day21:webkit:headless
npm run test:day21:webkit:headed
```

### Direct Playwright commands

```powershell
npx playwright test --project=chromium
npx playwright test tests/login.spec.js --project=chromium --headed
```

## What the tests demonstrate

- `auth.setup.js` logs in the normal and second practice accounts.
- `dashboard.spec.js` opens the dashboard 40 times using the normal saved state.
- `admin.spec.js` loads a separate saved state for the second account.
- `login.spec.js` starts with an empty browser state and verifies the login form.

## Saved login FAQ

### The test still shows the login page

Run setup again. The old state may be expired or was saved before a successful login.

### The saved file is missing

The setup project did not run or the authentication file path is incorrect. Check `playwright/.auth/` and run a setup-enabled project.

### Can parallel tests share one account?

Yes for tests that only read data. Use separate accounts for tests that change shared data.

### Is the saved file safe to push?

No. Anyone with the file can act as that user. Keep `playwright/.auth/` in `.gitignore`.

### Do passkeys work?

The practice app does not support passkeys. On applications that do, passkey or WebAuthn setup can use `context.credentials.install()` in a compatible Playwright environment.

## Reports

- HTML: `playwright-report/index.html`
- JSON: `reports/playwright-results.json`
- JUnit: `reports/playwright-results.xml`
- Blob: `reports/blob-report/`
- Allure: `reports/allure-results/`
- Test evidence: `test-results/`

Open the HTML report with:

```powershell
npm run test:report
```

## Author

- LinkedIn: [linkedin.com/in/sumit-saha11](https://www.linkedin.com/in/sumit-saha11)
- GitHub: [github.com/sumit-saha-11](https://github.com/sumit-saha-11)
