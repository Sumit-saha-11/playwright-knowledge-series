# Playwright Knowledge Series - Day 17

This project contains the Day 17 automation examples for **Codegen, UI Mode and Inspector** in the 30-day Playwright 0 to Expert LinkedIn series.

The lesson focuses on one runnable topic using the Rahul Shetty Academy practice registration page.

## Purpose

The examples help beginners turn browser interactions into a readable Playwright test, clean a generated draft, replay the test, and inspect failures. Each test uses simple JavaScript, user-visible locators, and a small learning scope.

## Practice app setup

Use the Rahul Shetty Academy practice registration page at:

`https://rahulshettyacademy.com/client/#/auth/register`

The test uses practice-only data:

- First name: `Test`
- Last name: `User`
- Email: `test@example.com`
- Agreement checkbox: checked

The supplied `playwright.config.js` runs Chromium, Google Chrome, Firefox, and WebKit projects. It captures traces and writes the configured HTML, JSON, JUnit, blob, and Allure reports.

## Day 17 topics

### Codegen

- Codegen records browser actions as draft Playwright code.
- The recorded code may contain extra clicks or implementation-heavy locators.
- A generated draft can be written directly to a test file with `-o`.

### Cleaning a recording

- Remove unnecessary `click()` calls.
- Prefer role, label, placeholder, or text locators.
- Add assertions for values and state.
- Treat passwords and other secrets as environment variables.

### UI Mode

- UI Mode replays tests with a timeline and snapshots.
- The timeline can move back to a chosen step.
- Locator, Source, Log, Errors, and Network views help explain failures.
- Watch can replay a saved test when needed.

### Inspector

- `--debug` opens the Inspector.
- The Inspector moves through a test one step at a time.
- Pick locator identifies and copies a locator for a selected element.
- `page.pause()` creates a pause and opens the Inspector in a visible browser or debug run.
- Remove `page.pause()` before committing.

## Project structure

```text
Day 17/
|-- video/
|   `-- playwright-codegen-live-demo.mp4
|-- playwright.config.js
|-- package.json
|-- package-lock.json
|-- README.md
`-- tests/
    `-- register-codegen.spec.js
```

## Installation

```powershell
npm install
npx playwright install chromium chrome firefox webkit
```

## Run tests

Run the PDF-aligned registration test headlessly:

```powershell
npm run test:register:chromium:headless
npm run test:register:chrome:headless
npm run test:register:firefox:headless
npm run test:register:webkit:headless
```

Run the test in every configured browser:

```powershell
npx playwright test tests/register-codegen.spec.js --workers=1 --retries=0
```

### Codegen

```powershell
npx playwright codegen "https://rahulshettyacademy.com/client/#/auth/register"
```

Save a draft directly to a test file:

```powershell
npx playwright codegen "https://rahulshettyacademy.com/client/#/auth/register" --target=playwright-test -o tests/draft.spec.js
```

### UI Mode

```powershell
npm run test:register:ui
```

### Inspector

```powershell
npm run test:register:debug
```

### Open the HTML report

```powershell
npm run test:report
```

## Example case

### `register-codegen.spec.js`

- Open the registration page.
- Fill the first name.
- Fill the last name.
- Fill the email address.
- Check the agreement checkbox.
- Assert the three values and checkbox state.

The test uses role and placeholder locators that describe what a user sees.

## Try the failure example

In `tests/register-codegen.spec.js`, temporarily change `Test` to `Tset`. Run UI Mode, inspect the red step, then restore `Test`.

## PDF coverage checklist

- [x] Record the registration flow with Codegen.
- [x] Clean extra clicks and keep readable locators.
- [x] Add assertions to prove behavior.
- [x] Use UI Mode to replay and inspect steps.
- [x] Use the Inspector and `--debug` to debug line by line.
- [x] Understand `page.pause()` and breakpoint behavior.
- [x] Prefer role and placeholder locators.
- [x] Keep real passwords and secrets out of source control.
- [x] Save a Codegen draft directly with `-o`.

## Visual evidence

The project keeps the local Codegen walkthrough video:

[Watch the Codegen demo](video/playwright-codegen-live-demo.mp4)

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
