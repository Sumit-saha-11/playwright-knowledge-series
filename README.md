# Playwright 0 to Expert

![Playwright](https://img.shields.io/badge/Playwright-1.66-45ba4b?logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/Language-JavaScript-f7df1e?logo=javascript&logoColor=black)
![Practice](https://img.shields.io/badge/Practice-Sauce%20Demo-red)

A 30-day Playwright knowledge series by **Sumit Saha**. This repository contains tested JavaScript examples that help testers move from manual testing to practical Playwright automation.

## Purpose

The goal of this series is to help more people learn Playwright with confidence.

- Explain automation in simple language for manual testers and junior QA engineers
- Turn every concept into one short, runnable example
- Teach locators, waits, assertions, hooks, fixtures, reports, debugging, and CI
- Show complete code from setup through a full framework
- Demonstrate how to verify real behavior and create test evidence
- Encourage learners to run, change, break, and improve every example

Each topic follows the same learning pattern: explain the problem, show how Playwright solves it, define unfamiliar terms, list requirements, provide exact commands, run a small hands-on example, and share key takeaways.

## Day 7: Hooks, Tags and Annotations

This repository currently demonstrates the Day 7 topic using Sauce Demo.

### Hooks

| Hook | Runs |
|---|---|
| `test.beforeAll()` | Once before the test group |
| `test.beforeEach()` | Before every test in the group |
| `test.afterEach()` | After every test in the group |
| `test.afterAll()` | Once after the test group |

### Tags

- `@smoke` identifies fast, important checks.
- `@slow` identifies a longer checkout workflow.
- `test.slow()` triples the test timeout.
- `--grep @smoke` runs matching tests.
- `--grep-invert @smoke` excludes matching tests.

### Annotations

- `test.skip()` marks a test as skipped.
- `test.fixme()` marks a known unfinished or broken test.
- `test.fail()` marks an intentionally failing assertion.
- `test.slow()` provides extra test time.
- Custom annotations can link defects or add evidence to reports.

## 30-day roadmap

### Phase 1: Basics

| Day | Topic | Goal |
|---|---|---|
| 1 | Manual to automation | Understand why and what to automate |
| 2 | Set up Playwright | Install Node.js, VS Code, Playwright, and Chrome |
| 3 | Your first test | Write, run, and intentionally debug a test |

### Phase 2: Core skills

| Day | Topic | Goal |
|---|---|---|
| 4 | Locators | Learn role, label, text, test ID, CSS, XPath, strict mode, and filtering |
| 5 | Actions and waits | Click, fill, check, select, hover, press, auto-wait, and timeout |
| 6 | Assertions | Use visible, text, URL, count, soft, polling, and custom assertions |
| 7 | Hooks, tags and annotations | Group setup and run selected tests |
| 8 | Steps and attachments | Add named steps and report evidence |
| 9 | Fixtures | Reuse setup, teardown, and ready-made test dependencies |
| 10 | Page Object Model | Move locators and actions into maintainable page classes |

### Phase 3: Build a framework

| Day | Topic | Goal |
|---|---|---|
| 11 | Data and environments | Drive tests with data and environment variables |
| 12 | Config and setup | Configure projects, dependencies, servers, and global setup |
| 13 | Reporters | Generate HTML, JSON, JUnit, blob, Allure, and CI reports |
| 14 | Flaky tests and retries | Identify failure causes and use retries responsibly |
| 15 | CLI and suite organization | Run failed, changed, smoke, and regression tests |
| 16 | Browser contexts and users | Isolate users and test multi-user workflows |

### Phase 4: Debug and evidence

| Day | Topic | Goal |
|---|---|---|
| 17 | Codegen, UI mode and Inspector | Record, clean, inspect, and debug tests |
| 18 | Traces, screenshots and video | Replay failures and attach proof |

### Phase 5: Real-world scenarios

| Day | Topic | Goal |
|---|---|---|
| 19 | API testing | Use request fixtures for setup and API assertions |
| 20 | Network and WebSocket mocking | Control responses, errors, HAR, and live connections |
| 21 | Login once, roles and passkeys | Reuse storage state and test secure login flows |
| 22 | Parallel runs, sharding and locks | Scale and synchronize test suites |
| 23 | Visual and accessibility testing | Compare snapshots and inspect accessibility |
| 24 | Tabs, iframes, Shadow DOM and dialogs | Handle nested pages and browser interactions |
| 25 | Time, location and mobile emulation | Test clock, locale, geolocation, and device profiles |

### Phase 6: Expert and AI

| Day | Topic | Goal |
|---|---|---|
| 26 | CI/CD and Docker | Run browser tests on every change |
| 27 | MCP and Test Agents | Use AI for browser planning, generation, and healing |
| 28 | Beyond web testing | Understand library, Electron, Android, component, and Appium options |
| 29 | A complete framework | Combine tests, pages, fixtures, data, reports, and CI |
| 30 | What's new and a cheat sheet | Review recent features and share a reusable reference |

## Project structure

```text
Day 7/
|-- .gitignore
|-- package.json
|-- package-lock.json
|-- playwright.config.js
|-- README.md
`-- tests/
    |-- hooks.spec.js
    |-- tags.spec.js
    |-- annotations.spec.js
    `-- organize.spec.js
```

## Sauce Demo setup

The examples use the standard public Sauce Demo account:

| Field | Value |
|---|---|
| Username | `standard_user` |
| Password | `secret_sauce` |

The automated flows cover login, inventory, cart, and checkout.

## Requirements

- Node.js 18 or newer
- npm
- Google Chrome
- Internet access to [Sauce Demo](https://www.saucedemo.com/)

## Installation

```powershell
npm install
npx playwright install chrome
```

## Run the tests

```powershell
npm test
npm run test:hooks
npm run test:tags
npm run test:annotations
npm run test:smoke
npm run test:slow
npm run test:not-smoke
npm run test:report
```

### Run a spec in headed or headless mode

| Example | Headed command | Headless command |
|---|---|---|
| Hooks | `npm run test:hooks:headed` | `npm run test:hooks:headless` |
| Tags | `npm run test:tags:headed` | `npm run test:tags:headless` |
| Annotations | `npm run test:annotations:headed` | `npm run test:annotations:headless` |
| Organized tests | `npm run test:organize:headed` | `npm run test:organize:headless` |

Direct Playwright commands are also documented at the top of every spec:

```powershell
npx playwright test tests/hooks.spec.js --headed --project=chromium
npx playwright test tests/tags.spec.js --project=chromium
npx playwright test tests/annotations.spec.js --headed --project=chromium
npx playwright test tests/organize.spec.js --project=chromium
```

Run directly through the Playwright CLI:

```powershell
npx playwright test
npx playwright test --grep @smoke
npx playwright test --grep-invert @slow
npx playwright test --project=chromium
npx playwright test --ui
```

## Headless and headed mode

```powershell
$env:HEADED="false"
npm test

$env:HEADED="true"
npm test
```

Remove the environment variable:

```powershell
Remove-Item Env:HEADED
```

## Change the practice URL

Every test navigates directly to `https://www.saucedemo.com/` from its `page.goto(...)` call. The URL is not stored in `playwright.config.js`.

## Reports

| Report | Location |
|---|---|
| HTML | `playwright-report/index.html` |
| JSON | `reports/playwright-results.json` |
| JUnit | `reports/playwright-results.xml` |
| Blob | `reports/blob-report/` |
| Allure | `reports/allure-results/` |
| Test evidence | `test-results/` |

Open the HTML report:

```powershell
npm run test:report
```

## Series format

Each post follows a consistent structure:

1. Explain the tester's problem.
2. Show how Playwright solves it.
3. List required tools or packages.
4. Define unfamiliar terms in plain language.
5. Provide exact commands and a small example.
6. Share a repeatable mindset and key takeaways.
7. Use one clear visual.

The series is written for manual testers moving into automation, junior QA engineers, and developers who want to build stable browser tests. Code stays small enough to understand and complete enough to run.

## Learning mindset

- Learn one concept at a time.
- Run every example yourself.
- Change locators and values.
- Break one test on purpose.
- Read the report and trace.
- Prefer user-visible locators.
- Do not add sleeps when Playwright can wait.
- Keep tests independent and repeatable.
- AI and generated code are drafts: review every line.

## Author

Created and maintained by **Sumit Saha**.

- LinkedIn: [linkedin.com/in/sumit-saha11](https://www.linkedin.com/in/sumit-saha11)
- GitHub: [github.com/sumit-saha-11](https://github.com/sumit-saha-11)
