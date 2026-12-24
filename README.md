# Playwright Knowledge Series - Day 11

This lesson teaches **Data-driven Tests and Environments** in the 30-day Playwright 0 to Expert LinkedIn series.

## Purpose

The example runs the same register-page steps with several different data rows instead of copying the test. It also keeps environment-specific values outside the test.

## Practice app

Use the Rahul Shetty Academy practice register page:

https://rahulshettyacademy.com/client/#/auth/register

The tests use practice email addresses and do not enter real personal information.

## Topics covered

### Test data

`data/registerCases.js` stores each case name and form values. The test imports these rows and creates one test per row.

### One test and a loop

```javascript
for (const row of rows) {
  test(row.case, async ({ page }) => {
    // Open, fill, register, and check
  });
}
```

One loop creates multiple Playwright tests. Adding a new row creates a new test without copying the test logic.

### Environment values

The register URL and password come from environment variables:

```text
REGISTER_URL=https://rahulshettyacademy.com/client/#/auth/register
PASSWORD=Test@1234
```

PowerShell:

```powershell
$env:REGISTER_URL="https://rahulshettyacademy.com/client/#/auth/register"
$env:PASSWORD="Test@1234"
npm run test:register:headless
```

## Project structure

```text
Day 11/
|-- playwright.config.js
|-- package.json
|-- package-lock.json
|-- README.md
|-- data/
|   `-- registerCases.js
|-- pages/
|   `-- RegisterPage.js
`-- tests/
    `-- register.spec.js
```

## Installation

```powershell
npm install
npx playwright install chrome
```

## Run tests

```powershell
npm run test:register:headless
npm run test:register:headed
npm run test:register:all:headless
npm run test:register:all:headed
```

## Example cases

- No first name
- Short phone number
- Password and confirm password mismatch
- Age checkbox not ticked
- Empty phone number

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
