# Day 8 - Test Steps and Attachments

Create readable report steps with `test.step()` and add evidence with `testInfo.attach()`.
This lesson uses Sauce Demo: `https://www.saucedemo.com/`

Login: `standard_user`  
Password: `secret_sauce`

## Setup

```bash
npm install
npx playwright install chrome
```

The project uses the supplied `playwright.config.js` exactly.

## Separated test files

- `tests/steps.spec.js` demonstrates named and nested steps.
- `tests/attachments.spec.js` demonstrates screenshots, text, local files, and a visible failure exercise.

## Run commands

```bash
npm run test:steps:headless
npm run test:attachments:headless
npm run test:steps:headed
npm run test:attachments:headed
npx playwright show-report
```

## Try it

```bash
npx playwright test tests/steps.spec.js --project=chromium
npx playwright test tests/attachments.spec.js --project=chromium
```

For a deliberately visible failure, change `Remove` to `Delete` in `tests/attachments.spec.js`.

## Series overview

- [`main`](https://github.com/Sumit-saha-11/playwright-knowledge-series)
- [`test-steps-attachments`](https://github.com/Sumit-saha-11/playwright-knowledge-series/tree/test-steps-attachments)
