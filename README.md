# Playwright Knowledge Series - Day 13

This branch contains the Day 13 automation examples for **Reporters and Merged Reports** in the 30-day Playwright 0 to Expert LinkedIn series.

The main branch contains the complete 30-day series overview and repository purpose. This branch focuses on one runnable topic using the Rahul Shetty Academy practice app.

## Purpose

The examples show how to choose a report for its audience, configure multiple reports for one run, split tests into shards, merge blob reports, and create a custom reporter. Each example uses simple JavaScript and a small learning scope.

## Practice app setup

Use the Rahul Shetty Academy practice registration page:

`https://rahulshettyacademy.com/client/#/auth/register`

The supplied `playwright.config.js` runs the configured Chromium, Google Chrome, Firefox, and WebKit projects. It retries failed tests once, captures traces, and writes HTML, JSON, JUnit, blob, and Allure reports.

Only practice fields and validation behavior are used. Do not enter real personal data.

## Day 13 topics

### Choose a reporter

- `list` prints one result per test.
- `line` updates the terminal while tests run.
- `dot` prints one mark per test.
- `html` creates a clickable report for the team.
- `junit` creates XML for CI servers.
- `json` creates machine-readable test data.
- `blob` creates raw report files that can be merged after sharded runs.
- Allure creates a richer dashboard with history, charts, steps, and attachments.

### HTML report

The HTML report is best for manual review and team sharing. It shows passed and failed tests, browser project tags, steps, errors, screenshots, and traces.

### JUnit report

The JUnit XML report is useful for CI servers. The JUnit reporter requires an `outputFile` in the configuration.

### Blob and merged reports

A shard runs one slice of the test suite. Each shard creates a blob file. The blob files are then copied into one folder and merged into a single HTML report.

### Allure report

Allure provides a richer dashboard. Install Allure once, run the Playwright tests, generate the report, and open it in the browser.

### Custom reporter

A custom reporter uses Playwright test results to create a report in a format you choose. This lesson's reporter creates a small HTML page showing how many tests passed or failed and the result of each test.

## Project structure

```text
Day 13/
|-- playwright.config.js
|-- package.json
|-- package-lock.json
|-- README.md
|-- reporters/
|   `-- custom-reporter.js
|-- reports/
|   `-- custom-report.html
`-- tests/
    `-- reporting.spec.js
```

## Installation

```powershell
npm install
npx playwright install
npx playwright install chrome
```

## Run tests

### Chromium

```powershell
npm run test:reporting:chromium:headless
npm run test:reporting:chromium:headed
```

### Google Chrome

```powershell
npm run test:reporting:chrome:headless
npm run test:reporting:chrome:headed
```

### Firefox

```powershell
npm run test:reporting:firefox:headless
npm run test:reporting:firefox:headed
```

### WebKit

```powershell
npm run test:reporting:webkit:headless
npm run test:reporting:webkit:headed
```

### Every configured browser

```powershell
npm run test:reporting:headless
npm run test:reporting:headed
```

## Open the HTML report

```powershell
npx playwright show-report
```

## Allure report

Install Allure once:

```powershell
npm install -D allure-playwright
npm install -D allure-commandline
```

Generate and open Allure after a Playwright run:

```powershell
npm run allure:generate
npm run allure:open
```

The Allure report is written to `reports/allure-report/`.

## Custom reporter

The custom reporter is enabled in the `reporter` list in `playwright.config.js`. Its code is in `reporters/custom-reporter.js`. When tests finish, it writes `reports/custom-report.html` with the total, passed, failed, and skipped counts and each test's result.

Run the Chromium tests and generate or update the report:

```powershell
npm run test:reporting:custom
```

Open the report from the last run without rerunning tests:

```powershell
npm run report:custom
```

The custom HTML report is kept visible by `.gitignore`.

## Split and merge reports

Create the first shard:

```powershell
npm run test:reporting:shard1
```

Create the second shard:

```powershell
npm run test:reporting:shard2
```

Merge both blob reports into one HTML report:

```powershell
npm run test:reporting:merge
```

The shard output is stored separately in `reports/all-blobs/shard1/` and `reports/all-blobs/shard2/`. The merge command removes old root zip files, copies both shard zip files into `reports/all-blobs/`, and creates the merged HTML report.

## Direct Playwright commands

```powershell
npx playwright test tests/reporting.spec.js --project=chromium
npx playwright test tests/reporting.spec.js --headed --project=chromium
npm run test:reporting:custom
```

## Example cases

### `reporting.spec.js`

- Confirm the registration page and URL are ready.
- Confirm the email input is shown.
- Confirm the password input is shown.
- Exercise the phone-number input with practice text.

## Reports

- HTML: `playwright-report/index.html`
- JSON: `reports/playwright-results.json`
- JUnit: `reports/playwright-results.xml`
- Blob: `reports/blob-report/` and `reports/all-blobs/`
- Allure: `reports/allure-results/`
- Custom HTML: `reports/custom-report.html`
- Test evidence: `test-results/`

Generated Playwright reports and test artifacts are not ignored, so they remain visible in the project. `node_modules/` and the local Playwright cache are ignored.

## Author

- LinkedIn: [linkedin.com/in/sumit-saha11](https://www.linkedin.com/in/sumit-saha11)
- GitHub: [github.com/sumit-saha-11](https://github.com/sumit-saha-11)
