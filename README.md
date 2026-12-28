# Playwright Knowledge Series - Day 16

This project contains the Day 16 automation example for **Browser Contexts and
Multi-user Tests** in the 30-day Playwright learning series.

The lesson follows two people in one test: a guest sends a message, then an
admin signs in separately and finds that message. The main idea is that each
person needs a separate browser context so their cookies and login state stay
isolated.

## Purpose

The example shows how to:

- create separate browser contexts for two users;
- submit a contact form as a guest;
- create a unique subject so the test can identify its message;
- sign in as an admin in a different context;
- confirm the admin can find the guest's message;
- verify the guest context remains logged out;
- close both contexts after the test.

The project uses JavaScript and Playwright's built-in role, label, test ID, and
locator APIs.

## Demo application

The test uses the public practice application:

`https://automationintesting.online`

It submits sample contact information and uses the demo login shown in the
lesson. Do not use personal information.

## Existing browser configuration

The supplied `playwright.config.js` is preserved. It configures these browser
projects:

- `chromium` - configured to use the Google Chrome channel;
- `Google Chrome` - also configured to use the Google Chrome channel;
- `firefox`;
- `webkit`.

The two Chrome project names run the same test separately against the Chrome
channel. Firefox and WebKit use their configured Playwright browsers. The
configuration also controls headed/headless mode, timeouts, retries, traces,
and reports.

## Day 16 topics

### Browser contexts

A browser context is a separate browser session with its own cookies and
storage. The test creates one context for the guest and another for the admin:

```js
const guestContext = await browser.newContext();
const adminContext = await browser.newContext();
```

Each context gets its own page. Two tabs in the same context share session data,
so separate tabs alone do not represent separate users.

### Guest sends a message

The guest fills in the contact form and submits it. The subject includes the
current time:

```js
const subject = `Room question ${Date.now()}`;
```

That makes this run's message distinguishable from older messages on the shared
demo site.

### Admin finds the message

The admin signs in from the admin context and opens the message list. The test
checks the submitted subject in the page.

The `messageIsSaved` helper checks whether the shared demo has saved the
subject yet. This extra wait is only for the public site's update timing. The
lesson's main checks—separate contexts, admin login, inbox visibility, and
guest isolation—are still performed in the browser.

### Prove session isolation

After the admin signs in, the guest context opens `/admin`. The guest still
sees the username field, showing that the admin's login did not carry over to
the guest's separate context.

## Project structure

```text
Day 16/
|-- playwright.config.js
|-- package.json
|-- package-lock.json
|-- README.md
|-- .gitignore
`-- tests/
    `-- guest-admin.spec.js
```

Playwright results and generated reports are written to ignored output
directories.

## Installation

Install the project's dependencies and browser binaries:

```powershell
npm install
npx playwright install chromium chrome firefox webkit
```

## Run tests in headless mode

Run this lesson in one configured browser at a time:

```powershell
npm run test:chromium:headless -- guest-admin
npm run test:chrome:headless -- guest-admin
npm run test:firefox:headless -- guest-admin
npm run test:webkit:headless -- guest-admin
```

The `-- guest-admin` part asks Playwright to run only the test file whose name
contains `guest-admin`.

## Run tests in headed mode

Headed mode opens a visible browser so you can watch each step:

```powershell
npm run test:chromium:headed -- guest-admin
npm run test:chrome:headed -- guest-admin
npm run test:firefox:headed -- guest-admin
npm run test:webkit:headed -- guest-admin
```

## Hands-on practice

1. Change the message text and run the test again.
2. Replace the unique subject with a fixed one. Notice why older messages can
   make the test harder to understand.
3. Use one browser context for both pages and observe that contexts—not tabs—
   are what separate user sessions.
4. Change one form value at a time and see how the test behaves.

## Troubleshooting

- **The message is not found:** The practice site is shared and may be slow or
  temporarily unavailable. The test waits for the message to be saved before
  checking the admin page.
- **The form shows validation errors:** Use a phone number of 11–21 characters,
  a subject of 5–100 characters, and a message of at least 20 characters.
- **A locator no longer matches:** The demo page may have changed. Check the
  current page labels and test IDs before updating a locator.
- **A test is flaky:** Use the trace from the Playwright report to see which
  page action or assertion failed.

## Reports

Playwright report output is configured in `playwright.config.js`:

- HTML report: `playwright-report/`
- JSON and JUnit results: `reports/`
- Blob report and Allure results: `reports/`
- Test traces and failure artifacts: `test-results/`

Generated reports, browser results, dependencies, and local environment files
are ignored in `.gitignore`.

## Author

- LinkedIn: [linkedin.com/in/sumit-saha11](https://www.linkedin.com/in/sumit-saha11)
- GitHub: [github.com/sumit-saha-11](https://github.com/sumit-saha-11)
