# Playwright Knowledge Series - Day 18

This project contains the Day 18 automation example for **Traces, Screenshots and Video**.

The lesson demonstrates how a failed locator mismatch produces retry evidence and how to inspect that evidence.

## Purpose

The example shows how to:

- record every test trace;
- create screenshots at important steps;
- inspect page snapshots, actions, Console, and Network;
- identify a locator mismatch;
- attach useful evidence to a bug report.

## Demo application

The test uses:

`https://rahulshettyacademy.com/client/#/auth/register`

It checks the registration button and does not submit personal information.

## Trace, screenshot, and video

- **Trace:** a replay with actions, page snapshots, network activity, and browser messages.
- **Screenshot:** a picture of the page at failure.
- **Video:** a recording of the failed test run.
- **Artifact:** a file left by a test run.

The shared configuration uses:

```js
retries: 1,
use: {
  trace: 'on',
}
```

Every test run is recorded. The retry setting allows the mismatch to be rerun once.

## How to implement these concepts

### 1. Record a trace

The active setup records every test:

```js
use: {
  trace: 'on',
}
```

For the retry-based setup shown in the lesson, change it to:

```js
use: {
  trace: 'on-first-retry',
}
```

With `on-first-retry`, the first attempt is not recorded. A failing test retries once, and that retry is recorded.

### 2. Add a failure screenshot

Automatic failure screenshots can be enabled by adding this option:

```js
use: {
  screenshot: 'only-on-failure',
}
```

You can also take a screenshot at a specific step:

```js
await page.screenshot({ path: 'test-results/register-page.png' });
```

### 3. Add a failure video

Automatic failure videos can be enabled by adding:

```js
use: {
  video: 'retain-on-failure',
}
```

Use `video: 'on'` when every run must be recorded, including passing tests.

The current supplied configuration does not enable automatic failure screenshots or videos.

### 4. Record Chromium MP4

The Chromium-only screencast API can be used inside a test:

```js
await page.screencast.start({ path: 'test-results/register.mp4' });
// Perform the actions to capture.
await page.screencast.stop();
```

This API is Chromium-only, so do not run it in the Firefox or WebKit projects unless the call is skipped or made conditional.

Trace choices:

- `off`: never record;
- `on`: record every test;
- `on-first-retry`: record only the first retry;
- `retain-on-failure`: record runs and keep traces only for failures.

Test traces are written below `test-results/<test-name>/`:

- `trace.zip`

## Reproduce the failure

The checked-in [trace-demo.spec.js](./tests/trace-demo.spec.js) expects `Register` and passes. Change `Register` to `Submit`, run the test, and Playwright will retry. The trace can be inspected for the failed action.

Restore `Register` after inspecting the evidence.

## Inspect the trace

Open the HTML report:

```powershell
npx playwright show-report
```

Open a trace directly:

```powershell
npx playwright show-trace "test-results\<test-name>\trace.zip"
```

Open a trace in the terminal:

```powershell
npx playwright trace open "test-results\<test-name>\trace.zip"
```

List the captured actions from a terminal:

```powershell
npx playwright trace actions "test-results\<test-name>\trace.zip"
```

In the viewer:

1. select the failed action;
2. inspect the page snapshot and error;
3. check Console, Network, Source, and Call.

For a trace when the configured policy does not record one:

```powershell
npx playwright test --trace=on
```

## Bug report evidence

Attach:

- steps from the Actions list;
- expected and actual behavior;
- a screenshot of the failed page, if needed;
- `trace.zip`.

Use test data only and remove sensitive values before sharing.

## Included recording

The [included recording](./video/playwright-codegen-live-demo.mp4) shows registration-form interaction and generated role locators.

Play it on Windows:

```powershell
Start-Process .\video\playwright-codegen-live-demo.mp4
```

Launch Codegen:

```powershell
npx playwright codegen "https://rahulshettyacademy.com/client/#/auth/register"
```

## Project structure

```text
Day 18/
|-- .gitignore
|-- package.json
|-- package-lock.json
|-- playwright.config.js
|-- README.md
|-- video/
|   `-- playwright-codegen-live-demo.mp4
`-- tests/
    `-- trace-demo.spec.js
```

## Installation

```powershell
npm install
npx playwright install chrome firefox webkit
```

## Run tests in headless mode

```powershell
npm run test:trace:headless
npm run test:chrome:headless
npm run test:firefox:headless
npm run test:webkit:headless
```

## Run tests in headed mode

```powershell
npm run test:trace:headed
npm run test:chrome:headed
npm run test:firefox:headed
npm run test:webkit:headed
```

## Direct Playwright commands

```powershell
npx playwright test tests/trace-demo.spec.js --project=chromium
npx playwright test tests/trace-demo.spec.js --headed --project=chromium
```

## Hands-on practice

1. Change `Register` to `Submit` and run the trace test headlessly.
2. Open the retry trace and inspect the failed action, snapshot, Console, and Network.
3. Check the trace in `test-results/`, then restore `Register`.
4. Write a bug report with steps, expected/actual results, a screenshot, and the trace.

## Troubleshooting

- **No trace:** check that `trace: 'on'` is enabled.
- **No automatic screenshot or video:** the supplied configuration does not enable failure screenshot or video capture. Add explicit screenshot calls or a browser recording where needed.
- **Need a screenshot at one point:** call `page.screenshot()` at that step.
- **Need a trace directly:** use `show-trace` or [trace.playwright.dev](https://trace.playwright.dev/).

## Reports

- HTML: `playwright-report/index.html`
- JSON: `reports/playwright-results.json`
- JUnit: `reports/playwright-results.xml`
- Blob: `reports/blob-report/`
- Allure: `reports/allure-results/`
- Test evidence: `test-results/`

## Author

- LinkedIn: [linkedin.com/in/sumit-saha11](https://linkedin.com/in/sumit-saha11)
- GitHub: [github.com/sumit-saha-11](https://github.com/sumit-saha-11)
