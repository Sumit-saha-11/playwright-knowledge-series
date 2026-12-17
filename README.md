# Playwright Day 7 Learning Project

A beginner-friendly JavaScript/ESM Playwright Test project demonstrating hooks, tags, annotations, retries, traces, screenshots, and multiple report formats against [Sauce Demo](https://www.saucedemo.com/).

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
- Internet access to Sauce Demo

## Installation

```powershell
npm install
npx playwright install chrome
```

## Running tests

```powershell
npm test
npm run test:hooks
npm run test:tags
npm run test:smoke
npm run test:slow
npm run test:not-smoke
npm run test:annotations
npm run test:report
```

## Reports

- HTML: `playwright-report/index.html`
- JSON: `reports/playwright-results.json`
- JUnit: `reports/playwright-results.xml`
- Blob: `reports/blob-report/`
- Allure: `reports/allure-results/`
- Test artifacts: `test-results/`

## Sauce Demo credentials

- Username: `standard_user`
- Password: `secret_sauce`

## Configuration

See `playwright.config.js` for browser, timeout, retry, worker, headed-mode, and reporter settings.
