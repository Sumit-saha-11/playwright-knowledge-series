# Playwright Knowledge Series - Day 24

This branch contains the Day 24 automation examples for **Tabs, Frames, Files and Dialogs** in the 30-day Playwright 0 to Expert LinkedIn series.

The main branch contains the complete 30-day series overview and repository purpose. This branch focuses on one runnable topic using a simple local practice page.

## Purpose

The examples teach beginners how to handle browser tabs, iframe pages, open Shadow DOM, file upload and download events, and browser dialogs using simple Playwright code.

## Practice app setup

The tests create their own practice page using `page.setContent()`. No external website or local server is required.

The supplied `playwright.config.js` runs Chromium, Google Chrome, Firefox, and WebKit projects, retries failed tests once, captures traces, and writes HTML, JSON, JUnit, blob, and Allure reports.

## Tabs, Frames, Files and Dialogs topics

### The problem

Normal locators do not always work when a page opens another tab, places a page inside an iframe, uses Shadow DOM, opens a file chooser, starts a download, or displays a browser dialog. These actions require waiting for a browser event before continuing.

### Golden rule

Wait for the event before performing the action that creates it.

### New tab

Start waiting with `page.waitForEvent('popup')`, click the link, and use the returned tab page:

- `const tabPromise = page.waitForEvent('popup')`
- `await link.click()`
- `const tab = await tabPromise`
- `await expect(tab).toHaveURL('about:blank')`

### Iframe

Use `page.frameLocator()` to enter an iframe and then find elements inside it.

### Open Shadow DOM

Open Shadow DOM can be located using normal Playwright locators after it is attached to the page.

### File upload

Use `setInputFiles()` to give a file input a file made inside the test.

Use `page.waitForEvent('filechooser')` when a button opens the file chooser. After the event arrives, use `fileChooser.setFiles()` to choose the file.

### Download

Use `page.waitForEvent('download')` before clicking the download link:

- Check the suggested file name.
- Save the file with `download.saveAs()`.
- Read the saved file and check its contents.

### Dialogs

Use `page.once('dialog', ...)` to handle browser dialogs:

- Alert: accept the dialog.
- Confirm: accept or dismiss the dialog.
- Prompt: pass text to `dialog.accept()`.

## Project structure

```text
Day 24/
|-- playwright.config.js
|-- package.json
|-- package-lock.json
|-- README.md
|-- tests/
|   `-- tabs-frames-files-dialogs.spec.js
`-- .gitignore
```

## Installation

```powershell
npm install
npx playwright install
```

## Run tests

### Headless

```powershell
npm run test:day24:chromium:headless
npm run test:day24:google-chrome:headless
npm run test:day24:firefox:headless
npm run test:day24:webkit:headless
```

### Headed

```powershell
npm run test:day24:chromium:headed
npm run test:day24:google-chrome:headed
npm run test:day24:firefox:headed
npm run test:day24:webkit:headed
```

### All configured browsers

```powershell
npx playwright test tests/tabs-frames-files-dialogs.spec.js --project=chromium --project="Google Chrome" --project=firefox --project=webkit
```

### Open the HTML report

```powershell
npm run test:show-report
```

### Direct Playwright command

```powershell
npx playwright test tests/tabs-frames-files-dialogs.spec.js --project=chromium
```

## Example cases

[`tests/tabs-frames-files-dialogs.spec.js`](tests/tabs-frames-files-dialogs.spec.js) contains nine beginner-friendly tests:

1. Open a new tab and wait for the popup event.
2. Find a button inside an iframe.
3. Find a button inside open Shadow DOM.
4. Upload a file directly to a file input.
5. Open a file chooser with a button and choose a file.
6. Download a file, save it, and check its contents.
7. Accept an alert dialog.
8. Accept a confirm dialog.
9. Answer a prompt dialog.

The test file uses short comments to explain each important step.

## Remember

- Wait for the event before the action that creates it.
- Use `frameLocator()` for elements inside an iframe.
- Open Shadow DOM can be located normally.
- Use `setInputFiles()` for a file input.
- Use `waitForEvent('filechooser')` for a button that opens a chooser.
- Use `waitForEvent('download')` before clicking a download link.
- Handle dialogs with `page.once('dialog', ...)`.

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
