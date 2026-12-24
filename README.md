# Playwright Knowledge Series - Day 12

This lesson teaches **Shared Configuration, Global Setup, and Project Dependencies** in the 30-day Playwright 0 to Expert LinkedIn series.

## Purpose

The example uses a shared Playwright configuration, a global preflight check, and project dependencies to run browser tests consistently across Chromium, Google Chrome, Firefox, and WebKit.

## Practice app

Use the Rahul Shetty Academy practice registration page:

https://rahulshettyacademy.com/client/#/auth/register

The tests only open the registration page and verify visible elements. They do not submit data or use personal information.

## Topics covered

### Shared configuration

`playwright.config.js` stores common settings for the test suite:

- Test directory and timeouts
- Application base URL
- Screenshot and trace settings
- HTML report configuration
- Browser projects

### Global setup

`global-setup.js` performs an HTTP preflight check before Playwright starts the test projects.

If the practice application is unavailable, the test run stops early with an error.

### Setup project and dependencies

`tests/practice-app.setup.js` opens the registration page and checks that the Register button is visible.

Browser projects use `dependencies: ['setup']` to ensure the setup project completes before browser tests begin.

### Cross-browser testing

The same registration smoke test runs across four browser projects:

- Chromium
- Google Chrome
- Firefox
- WebKit

The test verifies that the email field is visible.

## Project structure

```text
Day 12/
|-- global-setup.js
|-- playwright.config.js
|-- package.json
|-- package-lock.json
|-- README.md
`-- tests/
    |-- practice-app.setup.js
    `-- registration.spec.js
```

## Installation

```powershell
npm install
npm run playwright:install
```

## Run tests

Run all browser projects in headless mode:

```powershell
npm run test:lesson:headless
```

Run individual browser projects:

```powershell
npm run test:lesson:chromium:headless
npm run test:lesson:google-chrome:headless
npm run test:lesson:firefox:headless
npm run test:lesson:webkit:headless
```

## Run with visible browsers

```powershell
npm run test:lesson:headed
npm run test:lesson:chromium:headed
npm run test:lesson:google-chrome:headed
npm run test:lesson:firefox:headed
npm run test:lesson:webkit:headed
```

## Reports

- HTML: `playwright-report/day12/`
- Test evidence: `test-results/day12/`
- Traces and screenshots: `test-results/day12/`

View the HTML report:

```powershell
npm run test:lesson:show-report
```

## Author

- LinkedIn: [linkedin.com/in/sumit-saha11](https://www.linkedin.com/in/sumit-saha11)
- GitHub: [github.com/sumit-saha-11](https://github.com/sumit-saha-11)