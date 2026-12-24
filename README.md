# Playwright Knowledge Series - Day 10

This branch contains the Day 10 automation examples for **Page Object Model** in the 30-day Playwright 0 to Expert LinkedIn series.

The main branch contains the complete 30-day series overview and repository purpose. This branch focuses on one runnable topic using Sauce Demo.

## Purpose

The example teaches beginners to keep locators and repeated actions in a reusable page class instead of copying them into every test.

## Practice app setup

Use the Sauce Demo practice app at `https://www.saucedemo.com/`:

- Username: `standard_user`
- Password: `secret_sauce`

The supplied `playwright.config.js` runs the Chromium project using Chrome, opens the browser maximized, retries failed tests once, captures traces, and writes the HTML, JSON, JUnit, blob, and Allure reports.

## Page Object Model topics

### Problem

The same locators copied into 50 tests become difficult to maintain. A UI change can require updates in many places.

### Page class

`pages/LoginPage.js` creates locators once and provides reusable actions:

- `this.username` finds the `Username` placeholder.
- `this.password` finds the `Password` placeholder.
- `this.loginButton` finds the button named `Login`.
- `login(username, password)` fills both fields and clicks the button.

### Test

`tests/login.spec.js` imports `LoginPage`, opens Sauce Demo, runs `login()`, and checks that the inventory page opens.

## Project structure

```text
Day 10/
|-- playwright.config.js
|-- package.json
|-- package-lock.json
|-- README.md
|-- pages/
|   `-- LoginPage.js
`-- tests/
    `-- login.spec.js
```

## Installation

```powershell
npm install
npx playwright install chrome
```

## Run tests

### Headless

```powershell
npm run test:login:headless
```

### Headed

```powershell
npm run test:login:headed
```

### All configured browsers

```powershell
npm run test:login:all:headless
npm run test:login:all:headed
```

### Open the HTML report

```powershell
npm run test:show-report
```

### Direct Playwright command

```powershell
npx playwright test login --headed --project=chromium
```

## Example case

`login.spec.js` verifies that:

- The browser opens `https://www.saucedemo.com/`.
- `standard_user` and `secret_sauce` are submitted through the page object.
- The URL contains `inventory`.
- The page title is `Swag Labs`.

## Remember

Change a locator in the page class, not in every test. Await each page-object action and keep assertions in the test.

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
