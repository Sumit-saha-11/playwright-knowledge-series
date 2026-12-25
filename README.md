# Playwright Knowledge Series - Day 15

This project contains the Day 15 automation examples for **CLI Flags and Suite Organization** in the 30-day Playwright 0 to Expert LinkedIn series.

The lesson teaches you how to run less test code without changing the test files. Simple tags let you choose a small smoke suite or a full regression suite, and command-line flags help with listing, filtering, retries, and browser-specific runs.

## Purpose

The examples show how to:

- run only the tests you need;
- separate smoke tests from regression tests;
- filter tests by tag or test name;
- preview test selection with `--list`;
- rerun failed tests;
- stop after a set number of failures;
- repeat a test for flakiness checks;
- run one configured browser project at a time.

The project uses simple JavaScript and clear locators.

## Demo application

Use the Rahul Shetty Academy practice registration application:

`https://rahulshettyacademy.com/client/#/auth/register`

The examples only open the practice page and interact with validation fields. They do not register a real account or submit personal data.

## Existing browser configuration

The supplied `playwright.config.js` is preserved. It already has these browser projects:

- `chromium` - Google Chrome
- `Google Chrome` - Google Chrome
- `firefox`
- `webkit`

The suite also keeps the existing headless setting, viewport, maximized launch options, retries, traces, and report configuration.

The `chromium` and `Google Chrome` project names both select the installed Google Chrome channel in the supplied configuration. They are separate Playwright projects, so the same tests run twice in Chrome when both are selected. The Firefox and WebKit projects use their respective Playwright browsers. The configuration is intentionally unchanged.

## Day 15 topics

### Two suites

A smoke suite is a small set of the most important checks. A regression suite contains broader checks for existing behavior.

This project has four tests:

- register page opens - `@smoke`
- email box is shown - `@smoke`
- phone error is shown - `@regression`
- password mismatch error is shown - `@regression`

Tags are added as the first option in `test(...)`:

```javascript
test('register page opens', { tag: '@smoke' }, async ({ page }) => {
  // test body
});
```

### Organizing tests with projects

The separate `playwright.suites.config.js` adds the two named suite projects shown in the PDF without changing `playwright.config.js`:

- `smoke` uses `grep: /@smoke/` and runs the two tagged smoke checks.
- `regression` has no grep filter, so it runs all four tests, including the smoke checks.

The specs are physically grouped under `tests/smoke/` and `tests/regression/`. The regression project discovers both folders, so it includes smoke checks as well as regression-specific checks. These suite projects use Playwright's default Chromium browser. The original browser configuration remains available for running the complete test set in each configured browser. `--grep "@regression"` is a narrower tag filter and runs only the two tests explicitly tagged `@regression`; use the regression project when you want the full suite.

### CLI flags

Start with `npx playwright test`.
In PowerShell, set `$env:HEADED = 'false'` before running these direct commands to keep them headless. The npm scripts below set it for you.

| Command or flag | What it does |
| --- | --- |
| `npx playwright test --list` | Lists tests without running them |
| `npx playwright test --grep "@smoke"` | Runs tests whose title or tag matches smoke |
| `npx playwright test --grep-invert "@smoke"` | Runs every test except smoke tests |
| `npx playwright test --grep "phone"` | Runs tests whose title matches `phone` |
| `npx playwright test --last-failed` | Runs tests that failed on the previous run |
| `npx playwright test --only-changed` | Runs changed test files; requires Git repository history |
| `npx playwright test --only-changed=main` | Compares changed files with the named Git branch |
| `npx playwright test --repeat-each=10` | Runs each selected test ten times |
| `npx playwright test --max-failures=2` | Stops after two failures |
| `npx playwright test --project=chromium` | Runs only the project named `chromium` (configured to use Chrome) |

PowerShell treats `@` specially in some command contexts, so quote tag values. Quote project names that contain spaces too:

```powershell
npx playwright test --project="Google Chrome"
npx playwright test --grep "@smoke"
```

Use `|` to select tests matching either tag:

```powershell
npx playwright test --grep "@smoke|@regression"
```

## Project structure

```text
Day 15/
|-- playwright.config.js
|-- playwright.suites.config.js
|-- package.json
|-- package-lock.json
|-- README.md
|-- .gitignore
`-- tests/
    |-- regression/
    |   `-- regression.spec.js
    `-- smoke/
        `-- smoke.spec.js
```

## Installation

```powershell
npm install
npx playwright install chromium chrome firefox webkit
```

## Run tests in headless mode

All smoke and regression tests:

```powershell
npm test
```

List tests without running them:

```powershell
npm run test:list
```

The npm scripts below explicitly set the project configuration's `HEADED=false` option, so these checks run headlessly even though the preserved configuration defaults to headed mode.

Run smoke or regression suites:

```powershell
npm run test:smoke
npm run test:regression
npm run test:not-smoke
```

`npm run test:smoke` runs the named `smoke` project (2 tests); `npm run test:regression` runs the named `regression` project (all 4 tests). List these suite projects without running them:

```powershell
npm run test:suites:list
```

Run by configured browser:

```powershell
npm run test:chromium:headless
npm run test:chrome:headless
npm run test:firefox:headless
npm run test:webkit:headless
```

Run suite tags with the default browser selection:

```powershell
npm run test:smoke:headless
npm run test:regression:headless
```

Utility flags:

```powershell
npm run test:last-failed
npm run test:repeat
npm run test:max-failures
```

## Run tests in headed mode

Headed scripts are available for when you want to watch the browser. They are not used by the headless checks in this lesson:

```powershell
npm run test:chromium:headed
npm run test:chrome:headed
npm run test:firefox:headed
npm run test:webkit:headed
npm run test:smoke:headed
npm run test:regression:headed
```

## Direct Playwright commands

```powershell
$env:HEADED = 'false'
npx playwright test --project=chromium
npx playwright test tests/smoke/smoke.spec.js --grep "@smoke" --project=firefox
npx playwright test tests/regression/regression.spec.js --grep "@regression" --project=webkit
npx playwright test --grep-invert "@smoke"
npx playwright test --list
npx playwright test --max-failures=2
npx playwright test --config=playwright.suites.config.js --project=smoke
npx playwright test --config=playwright.suites.config.js --project=regression
```

`--last-failed` reads the previous run's saved failure list, so it only narrows the run when there were failures to save. `--only-changed` compares test files using Git history. It cannot be used in a folder without a Git repository and does not work until the relevant Git baseline exists. This lesson does not initialize or operate on Git; do not run that flag here unless you independently choose to set up Git.

## Hands-on workflow

1. Use `--list` to check what will run.
2. Run smoke tests after a quick build.
3. Run regression tests before a release.
4. If a test fails, fix it and use `--last-failed` to rerun failures.
5. In a Git-enabled project, use `--only-changed` to run tests affected by changed files. This project intentionally does not set up Git.
6. Use `--repeat-each` to investigate a test that appears flaky.
7. Run all relevant tests before release.

## Frequently asked questions

- **Why quote `@smoke` in PowerShell?** Quoting keeps the tag argument intact: `npx playwright test --grep "@smoke"`.
- **Why do tests repeat across projects?** Playwright runs each selected test in each configured project. Use `--project=firefox` (or another project) to select one; this configuration has two project names that both use Google Chrome.
- **Can two tags run together?** Yes. Use `npx playwright test --grep "@smoke|@regression"`.
- **Is smoke enough before a release?** No. Smoke is a quick usability check; run the full regression tests before release.
- **Why can `--only-changed` fail?** It depends on Git and an available base revision. It is not run as part of this project because Git setup and operations are intentionally out of scope.

## Reports

- HTML: `playwright-report/index.html`
- JSON: `reports/playwright-results.json`
- JUnit: `reports/playwright-results.xml`
- Blob: `reports/blob-report/`
- Allure results: `reports/allure-results/`
- Test evidence: `test-results/`

Generated Playwright and Allure output is ignored through `.gitignore`.

## Author

- LinkedIn: [linkedin.com/in/sumit-saha11](https://www.linkedin.com/in/sumit-saha11)
- GitHub: [github.com/sumit-saha-11](https://github.com/sumit-saha-11)