# Playwright Knowledge Series - Day 14

This project contains the Day 14 lesson on **Flaky Tests and Retries** from the Playwright 0 to Expert series. It uses the Rahul Shetty Academy practice registration page and demonstrates a reliable, auto-waiting visibility check.

## Purpose

The lesson shows how a test can pass and fail without code changes, how Playwright retries real failures, and how to fix the cause instead of relying on retries.

## Practice app

The test visits the registration page at `https://rahulshettyacademy.com/client/#/auth/register`. It only checks that the Register button becomes visible; it does not submit the form or create account data.

## Day 14 concepts

### Recognizing and fixing flaky checks

- A flaky test can pass on one run and fail on another even though the code and page have not changed.
- Checking too early, fixed sleeps, shared test data, unstable services, and test dependencies can cause flakiness.
- A **retry** is another attempt after a test fails. A **trace** records a run so you can inspect or replay what happened. A **worker** is a separate process that runs tests.
- The original fragile pattern moves on as soon as navigation commits, sleeps for a random duration, then checks visibility only once:

  ```js
  await page.goto(url, { waitUntil: 'commit' });
  await page.waitForTimeout(Math.random() * 3000);
  expect(await page.getByRole('button', { name: 'Register' }).isVisible()).toBe(true);
  ```

- Replace the fixed sleep and one-shot check with an auto-waiting assertion:

  ```js
  const registerButton = page.getByRole('button', { name: 'Register' });
  await expect(registerButton).toBeVisible();
  ```

  The assertion keeps checking until the configured expectation timeout (15 seconds in this project); a site that stays slow or never shows the button can still time out.
- Wait for an observable result, give tests independent data, keep tests independent, and inspect the trace or mock an unstable network call when appropriate.
- If a test passes locally but fails in CI, the slower environment may expose a timing issue. Use the trace to see what was not ready rather than increasing retries without investigating.
- The fixed registration-button check is in `tests/flaky.spec.js`.
- The separate error examples demonstrate which assertion failures match the configured retry rules and which do not.

### What retries mean

- A retry runs a failed test again. Playwright runs the retry in a fresh worker.
- If an attempt fails but a retry passes, the test is reported as **flaky**. If every attempt fails, it is **failed**.
- Retries can provide diagnostic evidence; they do not repair the cause and excessive retries can hide bugs.
- The Playwright config retries `/Target crashed/` errors up to two times and visibility assertion errors once. Other failures are not retried. It records a trace on the first retry.
- `beforeAll` setup may run again after a worker restarts, so tests and their setup should not depend on a previous test's state.

### Retry policies and scheduling

The active policy in `playwright.config.js` retries based on the failure message:

```js
retries: [
  { count: 2, condition: /Target crashed/ },
  { count: 1, condition: /toBeVisible/ },
],
retryStrategy: 'deferred',
use: { trace: 'on-first-retry' },
```

Playwright automatically retries matching failures. Wrong text, count mismatches, and ambiguous locators do not match these rules. If several rules match, the highest retry count wins. The PDF also shows a CI-wide alternative:

```js
retries: process.env.CI ? 2 : 0,
```

Check the installed Playwright version before using newer conditional or scheduling options.

- `immediate` is the default: retry as soon as a worker is available.
- `deferred` (introduced in 1.66) runs untried tests before retries and may run tests in parallel.
- `isolated` (available since 1.62) runs retries after the other tests, one at a time in one worker.
- `--fail-on-flaky-tests` makes a run fail when tests pass only after retrying.

The config selects `deferred` scheduling. `immediate` and `isolated` are alternatives. The installed version can be checked with `npx playwright --version`.

On the first attempt, `test.info().retry` is `0`; it increases for each retry. A failed test can restart its worker, which is why `beforeAll` setup may run again.

To set a retry count for just one test group:

```js
test.describe.configure({ retries: 2 });
```

This group setting is separate from the error-matched retry policy in the config.

## Project structure

```text
Day 14/
|-- .gitignore
|-- package.json
|-- package-lock.json
|-- playwright.config.js
|-- README.md
`-- tests/
    |-- flaky.spec.js
    |-- retry-visibility-timeout.spec.js
    |-- retry-wrong-text.spec.js
    |-- retry-count-mismatch.spec.js
    `-- retry-strict-mode.spec.js
```

Playwright output such as `test-results/`, `playwright-report/`, and `reports/` is already ignored by `.gitignore`.

## Install

Install the project's dependencies, then install the browsers you want to test:

```powershell
npm install
npx playwright install chrome firefox webkit
```

The configured Chromium and Google Chrome projects both use the Chrome channel. The Firefox and WebKit projects use their Playwright browser builds.

## Run headless tests

Run the stable lesson test in all configured browser projects:

```powershell
npm test
```

Run it headlessly or headed across all configured projects:

```powershell
npm run test:headless
npm run test:headed
```

Or choose a project:

```powershell
npm run test:chromium:headless
npm run test:google-chrome:headless
npm run test:firefox:headless
npm run test:webkit:headless
```

Headless is the default in `playwright.config.js`; the headed commands use Playwright's `--headed` option.

Headed equivalents are also available (`test:chromium:headed`, `test:google-chrome:headed`, `test:firefox:headed`, and `test:webkit:headed`). They are documented for later use and were not run for this lesson verification.

## Observe retries

The registration test does not force an error. Repeat it to see real results in the report:

```powershell
npx playwright test tests/flaky.spec.js --project=chromium --repeat-each=10
npm run test:show-report
```

The config retries matching errors only. This registration check may pass on every run, so seeing no retries is normal.

## Other error examples

These examples use small HTML snippets so each error is easy to understand and does not depend on the practice site. The quoted messages are the failure signatures shown by Playwright 1.66:

- `tests/retry-visibility-timeout.spec.js` looks for a button that is not on the page. Playwright reports `expect(locator).toBeVisible() failed`. This message matches `/toBeVisible/`, so Playwright retries it once.
- `tests/retry-wrong-text.spec.js` expects the heading to say `Dashboard` when it says `Welcome`. Playwright reports `expect(locator).toHaveText(expected) failed`. It does not match either configured retry rule, so it fails without a retry.
- `tests/retry-count-mismatch.spec.js` expects two list items when there is only one. Playwright reports `expect(locator).toHaveCount(expected) failed`. It does not match either retry rule, so it fails without a retry.
- `tests/retry-strict-mode.spec.js` clicks a `Save` button when two matching buttons exist. Playwright reports `strict mode violation` because the locator resolves to two elements. It does not match either retry rule, so it fails without a retry.

Run these examples separately from the stable lesson test:

```powershell
npm run test:error-examples:headless
```

This script runs the examples in the Chromium project only. It is expected to return a failure because all four examples intentionally trigger errors. Check the output to see that only the visibility error is retried.

## Investigate reports

Open the HTML report after a run:

```powershell
npm run test:show-report
```

To open a retry trace, find the retry in the HTML report and open its trace. You can also use:

```powershell
npx playwright show-trace test-results\<test-folder>\trace.zip
```

Other useful commands from the lesson:

```powershell
npm run test:headless -- --repeat-each=10
npm run test:headless -- --fail-on-flaky-tests
```

## Try the exercises

1. Run the fixed registration test repeatedly with `--repeat-each=10`.
2. Compare the reliable `expect(locator).toBeVisible()` assertion with the PDF's one-shot visibility check and random fixed sleep. Do not leave a deliberately broken check in the default suite.
3. Inspect the repeated run report. A failure retries only when its error message matches the configured condition.
4. Inspect the trace and consider which visible condition should be awaited for a failure on a slower CI machine.
5. Think through how shared data or test-order dependencies could make a suite flaky, then make each test independent.
6. Add `--fail-on-flaky-tests` to the repeated test command to fail the run if a test only passes after a retry.

## Reports and generated output

- HTML report: `playwright-report/index.html`
- Test artifacts and traces: `test-results/`
- JSON, JUnit, blob, and Allure reports: `reports/`

## Author

- LinkedIn: [linkedin.com/in/sumit-saha11](https://linkedin.com/in/sumit-saha11)
- GitHub: [github.com/sumit-saha-11](https://github.com/sumit-saha-11)
