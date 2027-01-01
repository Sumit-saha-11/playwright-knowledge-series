# Playwright Knowledge Series - Day 22

This project contains the Day 22 automation examples for **Parallel Runs, Shards and Locks** in the 30-day Playwright 0 to Expert LinkedIn series.

The project focuses on one runnable topic using the Rahul Shetty Academy practice app. The examples are intentionally small and beginner-friendly.

## Purpose

The examples help beginners understand how Playwright runs tests:

- A worker runs tests in a separate process.
- Independent tests can run at the same time.
- Tests in the same file can run concurrently when `fullyParallel` is enabled.
- Shards split tests across machines or processes.
- Shuffle changes test order and prints a seed for repeating that order.
- Serial mode runs tests one after another.
- Locks or serialization protect tests that share the same account or data.

## Rahul Shetty Academy practice app

Use the Rahul Shetty Academy practice app at:

https://rahulshettyacademy.com/client/#/auth/register

The examples only open the practice registration page and wait for a short time. They do not create accounts, submit practice data, or change account details.

The current `playwright.config.js` defines a Chromium project using the Google Chrome channel. It retries failed tests once, captures traces, and writes HTML, JSON, JUnit, blob, and Allure reports.

## Day 22 topics

### Workers

A worker is a separate Playwright process that runs tests.

- One worker runs tests one by one.
- Multiple workers run independent tests at the same time.
- More workers do not always make every test faster because browser startup and other setup add overhead.

### Parallel execution

Different test files normally run in different workers. `fullyParallel: true` also allows tests in the same file to run in parallel.

Only independent tests should run together. Tests must not depend on shared browser state, files, accounts, or test data.

### Sharding

Sharding splits a test suite across multiple machines or processes.

For example, `--shard=1/4` runs the first quarter of the suite. Each machine runs a separate shard:

- Machine 1: `--shard=1/4`
- Machine 2: `--shard=2/4`
- Machine 3: `--shard=3/4`
- Machine 4: `--shard=4/4`

Shards do not make tests faster on one machine. They distribute work across several machines.

### Shuffle

Shuffle changes test order. Playwright prints a seed at the start of the run:

```powershell
npx playwright test tests/parallel.spec.js --shuffle
```

Use the printed seed to repeat that order:

```powershell
npx playwright test tests/parallel.spec.js --shuffle=301787849
```

### Serial mode and locks

Use serial mode when tests depend on each other or share a resource:

```javascript
test.describe.configure({ mode: 'serial' });
```

The PDF's lock example illustrates tests waiting for the same account. Playwright does not provide the PDF's `{ lock: 'account' }` option as standard test syntax. This lesson uses standard Playwright serial mode instead.

Only use serialization for tests that truly need it. Independent tests should remain parallel.

## Project structure

```text
Day 22/
|-- .gitignore
|-- package.json
|-- package-lock.json
|-- playwright.config.js
|-- README.md
`-- tests/
    |-- parallel.spec.js
    `-- serial.spec.js
```

`playwright.config.js` is the only configuration file. The current project configures the Chromium project using the Google Chrome channel.

## Installation

```powershell
npm install
npx playwright install chrome
```

## Run tests

The default test command runs the currently configured project:

```powershell
npm test
```

The lesson scripts run headlessly unless the headed script is selected.

### Run the parallel examples

```powershell
npm run test:parallel:headless
npm run test:parallel:headed
```

### Run the serial example

```powershell
npm run test:serial:headless
npm run test:serial:headed
```

### Run the complete configured Chromium suite

```powershell
npm run test:chromium:headless
npm run test:chromium:headed
```

### Compare one worker and two workers

```powershell
npm run test:parallel:workers1
npm run test:parallel:workers2
```

The two-worker run is expected to finish sooner for independent tests, but real timing includes browser and setup overhead.

### Run a shard

```powershell
npm run test:parallel:shard
```

The script runs shard `1/2`. For a four-machine exercise, use:

```powershell
npx playwright test tests/parallel.spec.js --shard=1/4
npx playwright test tests/parallel.spec.js --shard=2/4
npx playwright test tests/parallel.spec.js --shard=3/4
npx playwright test tests/parallel.spec.js --shard=4/4
```

### Shuffle test order

```powershell
npm run test:parallel:shuffle
```

Copy the seed printed by Playwright and repeat the same order with `--shuffle=<seed>`.

## Direct Playwright commands

```powershell
npx playwright test tests/parallel.spec.js --project=chromium
npx playwright test tests/parallel.spec.js --workers=1 --project=chromium
npx playwright test tests/parallel.spec.js --workers=2 --project=chromium
npx playwright test tests/parallel.spec.js --shard=1/2 --project=chromium
npx playwright test tests/parallel.spec.js --shuffle --project=chromium
```

## Example cases

### `parallel.spec.js`

- Opens the Rahul Shetty Academy registration page.
- Runs two independent tests.
- Waits three seconds in each test to make the timing visible.
- Checks that the Let's Shop page title loads.

### `serial.spec.js`

- Uses `test.describe.configure({ mode: 'serial' })`.
- Runs the name and password examples in order.
- Demonstrates the PDF's shared-account/lock idea using standard Playwright behavior.

## Practice exercises

- Run the parallel example with one worker and two workers.
- Compare both run durations.
- Run one shard and note how many tests it executes.
- Run the suite with `--shuffle`.
- Repeat the shuffled order using the printed seed.
- Change one test to depend on another and observe why parallel execution can be unsafe.
- Add a shared resource and move the affected tests into a serial group.

## Reports

- HTML: `playwright-report/index.html`
- JSON: `reports/playwright-results.json`
- JUnit: `reports/playwright-results.xml`
- Blob: `reports/blob-report/`
- Allure: `reports/allure-results/`
- Test evidence: `test-results/`

Open the HTML report:

```powershell
npm run test:report
```

Generated Playwright output is ignored through `.gitignore`.

## Common problems

| Problem | What to check |
| --- | --- |
| Parallel tests fail together | Check for shared account, browser state, files, or test data. |
| Parallel tests do not get faster | Test startup and setup may add overhead; tests in one file run sequentially unless `fullyParallel` is enabled. |
| A serial test is skipped | In serial mode, tests after a failure are skipped by Playwright. |
| Shard runs too few tests | Confirm the shard number and total shard count. |
| Shuffle order cannot be repeated | Copy the complete seed printed at the start of the run. |
| Practice page does not load | Check internet access and the practice app URL. |
| Lock-like behavior is needed | Use serial mode or isolate test accounts and data; do not use unsupported lock syntax. |

## Author

- LinkedIn: [linkedin.com/in/sumit-saha11](https://www.linkedin.com/in/sumit-saha11)
- GitHub: [github.com/sumit-saha-11](https://github.com/sumit-saha-11)
