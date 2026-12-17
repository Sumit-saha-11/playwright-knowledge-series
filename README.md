# Playwright Knowledge Series - Day 7

This branch contains the latest Day 7 automation examples for **Hooks, Tags and Annotations** in the 30-day Playwright 0 to Expert LinkedIn series.

The main branch contains the complete 30-day series overview and repository purpose. This branch focuses on one runnable topic using Sauce Demo.

## Purpose

The examples help manual testers and QA engineers learn Playwright step by step. Each test uses simple JavaScript, clear locators, and an intentionally small learning scope.

## Sauce Demo setup

The URL is configured once in `playwright.config.js`:

```javascript
const baseURL = process.env.BASE_URL || 'https://www.saucedemo.com/';
```

All tests navigate with `page.goto('/')`. The standard credentials are:

- Username: `standard_user`
- Password: `secret_sauce`

## Day 7 topics

### Hooks

- `test.beforeAll()` runs once before the describe group.
- `test.beforeEach()` runs before every test.
- `test.afterEach()` runs after every test.
- `test.afterAll()` runs once after the describe group.

### Tags

- `@smoke` marks important fast checks.
- `@slow` marks the checkout workflow.
- `test.slow()` triples the timeout.
- `--grep @smoke` runs smoke tests.
- `--grep-invert @smoke` excludes smoke tests.

### Annotations

- `test.skip()` skips a test.
- `test.fixme()` marks known unfinished work.
- `test.fail()` marks an intentionally failing assertion.
- `test.slow()` provides extra time.
- Custom annotations add report information.

## Project structure

```text
Day 7/
|-- playwright.config.js
|-- package.json
|-- package-lock.json
|-- README.md
`-- tests/
    |-- hooks.spec.js
    |-- tags.spec.js
    |-- annotations.spec.js
    `-- organize.spec.js
```

## Installation

```powershell
npm install
npx playwright install chrome
```

## Run tests

```powershell
npm test
npm run test:hooks
npm run test:tags
npm run test:annotations
npm run test:smoke
npm run test:slow
npm run test:not-smoke
npm run test:report
```

## Reports

- HTML: `playwright-report/index.html`
- JSON: `reports/playwright-results.json`
- JUnit: `reports/playwright-results.xml`
- Blob: `reports/blob-report/`
- Allure: `reports/allure-results/`
- Test evidence: `test-results/`

## Author

- LinkedIn: [linkedin.com/in/sumit-saha11](https://www.linkedin.com/in/sumit-saha11)
- GitHub: [github.com/sumit-saha-11](https://github.com/sumit-saha-11)
