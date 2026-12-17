# Playwright Knowledge Series - Day 7

This repository contains beginner-friendly Playwright Test examples for the **Hooks, Tags and Annotations** topic in the 30-day Playwright 0 to Expert LinkedIn series.

The examples use the public [TodoMVC practice app](https://demo.playwright.dev/todomvc), JavaScript, Playwright Test, Google Chrome, HTML reports, and Allure result files.

## Purpose

The series helps manual testers and QA engineers learn Playwright step by step. It explains unfamiliar terms in simple language and uses one small runnable example at a time.

## Day 7 topics

### Hooks

- `test.beforeAll()` runs once before a describe group.
- `test.beforeEach()` runs before every test.
- `test.afterEach()` runs after every test.
- `test.afterAll()` runs once after a describe group.
- The example opens TodoMVC and adds a todo.

### Tags

- `@smoke` marks fast, important checks.
- `@slow` marks a complete TodoMVC workflow.
- `test.slow()` extends the test timeout.
- `--grep @smoke` runs matching tests.
- `--grep-invert @smoke` excludes matching tests.

### Annotations

- `test.skip()` skips a test.
- `test.fixme()` marks a known unfinished or broken test.
- `test.fail()` marks an intentionally failing assertion.
- `test.slow()` extends the timeout.
- Custom annotations add issue information to reports.
- `test.only()` should remain commented out before committing.

## Project structure

```text
Day 7/
|-- .gitignore
|-- package.json
|-- package-lock.json
|-- playwright.config.js
|-- README.md
`-- tests/
    |-- hooks.spec.js
    |-- tags.spec.js
    `-- annotations.spec.js
```

## Requirements

- Node.js 18 or newer
- npm
- Google Chrome
- Internet access to the TodoMVC practice app

## Installation

```powershell
npm install
npx playwright install chrome
```

## Configuration

The active settings are in `playwright.config.js`:

- Test directory: `./tests`
- Test timeout: 60 seconds
- Assertion timeout: 15 seconds
- Browser: Google Chrome
- Base URL: `https://demo.playwright.dev/todomvc`
- Retries: one
- Parallel tests: enabled
- Trace capture: always
- Browser window: maximized

## Run the tests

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

## Headless and headed mode

```powershell
$env:HEADED="false"
npm test

$env:HEADED="true"
npm test
```

## Reports

- HTML: `playwright-report/index.html`
- JSON: `reports/playwright-results.json`
- JUnit: `reports/playwright-results.xml`
- Blob: `reports/blob-report/`
- Allure: `reports/allure-results/`
- Test artifacts: `test-results/`

## Author

Created by **Sumit Saha**.

- LinkedIn: [linkedin.com/in/sumit-saha11](https://www.linkedin.com/in/sumit-saha11)
- GitHub: [github.com/sumit-saha-11](https://github.com/sumit-saha-11)
