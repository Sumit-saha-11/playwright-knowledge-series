# Playwright Knowledge Series - Day 23

This project contains the Day 23 automation examples for **Visual and Accessibility Testing** in the 30-day Playwright 0 to Expert LinkedIn series.

The project focuses on checking a live page with Playwright and axe. The examples are intentionally small and beginner-friendly.

## Purpose

The examples help beginners understand how Playwright can check a live web page:

- Confirm that important visible elements exist.
- Use role-based locators to check accessible elements.
- Scan the open page with axe for common accessibility-rule violations.
- Run the same checks in Chromium, Google Chrome, Firefox, and WebKit.

## Rahul Shetty Academy practice app

Use the Rahul Shetty Academy practice app at:

[https://rahulshettyacademy.com/client/#/auth/register](https://rahulshettyacademy.com/client/#/auth/register)

The examples open the live registration page, wait for the page to load, and check visible form elements. The axe example scans the open page and prints its findings.

The current `playwright.config.js` defines Chromium, Google Chrome, Firefox, and WebKit projects. It retries failed tests once, captures traces, and writes HTML, JSON, JUnit, blob, and Allure reports.

## Day 23 topics

### Live page checks

A live page check opens the application and confirms that important elements are visible.

The example checks:

- The Register heading.
- The First Name textbox.
- The Register button.

Role-based locators describe the element by its visible role and name, which is easier to understand than relying on long CSS selectors.

### Accessibility checks

The axe example scans the open page for common accessibility-rule violations.

The test prints the violation count and rule names, then compares the violation list with an empty list. If the page has violations, the test fails and shows the findings.

The live registration page currently reports five rule violations:

- `label`
- `landmark-one-main`
- `link-name`
- `region`
- `select-name`

Axe does not find every accessibility problem. Manual keyboard and screen-reader checks are still important.

### Browser projects

The lesson runs in four configured browser projects:

- Chromium
- Google Chrome
- Firefox
- WebKit

## Project structure

```
Day 23/
|-- .gitignore
|-- package.json
|-- package-lock.json
|-- playwright.config.js
|-- README.md
`-- tests/
    `-- visual.spec.js
```

`playwright.config.js` is the only configuration file.

## Installation

```
npm install
npx playwright install
npx playwright install chrome
```

## Run tests

The lesson scripts run headlessly unless the headed script is selected.

### Run Chromium

```
npm run test:visual:chromium:headless
npm run test:visual:chromium:headed
```

### Run Google Chrome

```
npm run test:visual:google-chrome:headless
npm run test:visual:google-chrome:headed
```

### Run Firefox

```
npm run test:visual:firefox:headless
npm run test:visual:firefox:headed
```

### Run WebKit

```
npm run test:visual:webkit:headless
npm run test:visual:webkit:headed
```

## Direct Playwright commands

```
npx playwright test tests/visual.spec.js --project=chromium
npx playwright test tests/visual.spec.js --project=google-chrome
npx playwright test tests/visual.spec.js --project=firefox
npx playwright test tests/visual.spec.js --project=webkit
```

## Example cases

### `visual.spec.js`

- Opens the live Rahul Shetty Academy registration page.
- Checks that the Register heading, First Name textbox, and Register button are visible.
- Scans the live page with axe.
- Prints the violation count and rule names.
- Uses the configured browser project for the run.

## Reports

- HTML: `playwright-report/index.html`
- JSON: `reports/playwright-results.json`
- JUnit: `reports/playwright-results.xml`
- Blob: `reports/blob-report/`
- Allure: `reports/allure-results/`
- Test evidence: `test-results/`

Open the HTML report:

```
npm run test:report
```

Generated Playwright output is ignored through `.gitignore`.

## Common problems

Problem | What to check

Page does not load | Check internet access and the practice app URL.

Browser is missing | Run `npx playwright install`.

Google Chrome is missing | Run `npx playwright install chrome`.

Axe reports violations | Read the rule names and review the live page; violations are findings, not a broken test setup.

Element check fails | Confirm that the page has loaded and that the heading or form text is still available.

## Author

- LinkedIn: [linkedin.com/in/sumit-saha11](https://linkedin.com/in/sumit-saha11)
- GitHub: [github.com/sumit-saha-11](https://github.com/sumit-saha-11)
