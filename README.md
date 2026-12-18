# Playwright Knowledge Series - Day 7

This branch contains the Day 7 Playwright examples for **Hooks, Tags and Annotations** using [Sauce Demo](https://www.saucedemo.com/).

## Purpose

The examples help manual testers and QA engineers learn Playwright with small, runnable JavaScript tests.

## Sauce Demo setup

The test files navigate directly to Sauce Demo:

```javascript
await page.goto('https://www.saucedemo.com/');
```

Use these credentials:

- Username: `standard_user`
- Password: `secret_sauce`

## Day 7 topics

### Hooks

- `test.beforeAll()` runs once before a test group.
- `test.beforeEach()` runs before every test.
- `test.afterEach()` runs after every test.
- `test.afterAll()` runs once after a test group.
- `test.describe()` groups related tests.

### Tags

- `@smoke` marks important fast checks.
- `@shop` marks shopping and cart checks.
- `@slow` marks longer workflows.
- `test.slow()` triples the timeout for a test.
- `--grep @smoke` runs matching tests.
- `--grep-invert @slow` runs tests without the `@slow` tag.

### Annotations

- `test.skip()` skips a test.
- `test.fixme()` marks unfinished known work.
- `test.fail()` marks an intentionally failing assertion.
- `test.slow()` provides extra timeout.
- Custom annotations add information to the HTML report.
- `test.only()` should remain commented out before commit.

## Project structure

```text
hooks-tags-annotations/
|-- .gitignore
|-- package.json
|-- package-lock.json
|-- playwright.config.js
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

## Run the tests

```powershell
npm test
npm run test:hooks
npm run test:tags
npm run test:annotations
npm run test:organize:headless
npm run test:organize:headed
npm run test:smoke
npm run test:slow
npm run test:not-smoke
npm run test:report
```

Direct Playwright commands:

```powershell
npx playwright test tests/hooks.spec.js --project=chromium
npx playwright test tests/tags.spec.js --project=chromium
npx playwright test tests/annotations.spec.js --headed --project=chromium
npx playwright test tests/organize.spec.js --project=chromium
npx playwright test organize --grep @smoke --project=chromium
npx playwright test tags --grep @slow --project=chromium
```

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
