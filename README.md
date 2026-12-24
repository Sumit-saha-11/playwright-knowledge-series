# Playwright Knowledge Series - Day 8

This branch contains the Day 8 automation examples for **Test Steps and Attachments** in the 30-day Playwright 0 to Expert LinkedIn series.

The main branch contains the complete 30-day series overview and repository purpose. This branch focuses on one runnable topic using Sauce Demo.

## Purpose

The examples help beginners create readable Playwright reports and add useful evidence to test results. Each test uses simple JavaScript, clear locators, and a small learning scope.

## Sauce Demo setup

Use the Sauce Demo practice app at `https://www.saucedemo.com/`.

The standard credentials are:

- Username: `standard_user`
- Password: `secret_sauce`

The supplied `playwright.config.js` runs the Chromium project using Chrome, opens the browser maximized, retries failed tests once, captures traces, and writes the HTML, JSON, JUnit, blob, and Allure reports.

## Day 8 topics

### Test steps

- `test.step(name, async () => {})` creates a named section in the report.
- Named steps help testers understand what a test is doing.
- A nested step belongs inside a parent step.
- `box: true` marks a nested step clearly when an action inside it fails.

### Attachments

- `testInfo.attach(name, { body, contentType })` adds text or screenshot evidence.
- PNG screenshots use `contentType: 'image/png'`.
- Text notes use `body` and `contentType: 'text/plain'`.
- Local files use `path` and `contentType`.

## Project structure

```text
Day 8/
|-- playwright.config.js
|-- package.json
|-- package-lock.json
|-- README.md
|-- files/
|   `-- invoice.txt
`-- tests/
    |-- steps.spec.js
    `-- attachments.spec.js
```

## Installation

```powershell
npm install
npx playwright install chrome
```

## Run tests

Running the default test command also generates the Allure report:

```powershell
npm test
```

To run the tests and open both the Playwright HTML and Allure reports:

```powershell
npm run test:allure
npm run test:reports
```

### Test steps

```powershell
npm run test:steps:headless
npm run test:steps:headed
```

### Attachments

```powershell
npm run test:attachments:headless
npm run test:attachments:headed
```

### Open the HTML report

```powershell
npm run test:show-report
```

### Generate and open the Allure report

After running the Playwright tests, generate and open Allure:

```powershell
npm run allure:generate
npm run allure:open
```

The generated report is written to `reports/allure-report/`.

### Direct Playwright commands

```powershell
npx playwright test tests/steps.spec.js --project=chromium
npx playwright test tests/attachments.spec.js --headed --project=chromium
```

## Example cases

### `steps.spec.js`

- Login to Sauce Demo.
- Add a product to the cart.
- Open the cart.
- Complete checkout with a parent step and nested details step.

### `attachments.spec.js`

- Attach a cart-page screenshot.
- Attach an order text note.
- Attach a local file.
- Attach a confirmation-page screenshot.
- Remove a product and attach an empty-cart screenshot.

## Try the failure example

In `tests/attachments.spec.js`, change the button name from `Remove` to `Delete`. Run the attachment test in headed mode, open the HTML report, and inspect the red failed step.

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
