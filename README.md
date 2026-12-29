# Playwright Knowledge Series - Day 19

This project contains the Day 19 automation examples for **API Testing** in
the 30-day Playwright 0 to Expert LinkedIn series.

The main branch contains the complete 30-day series overview and repository
purpose. This project focuses on one runnable topic using the Rahul Shetty
Academy practice app.

## Purpose

The examples help beginners understand API setup, API verification, and
browser verification using Playwright. Each test uses simple JavaScript,
clear comments, and a small learning scope.

## Rahul Shetty Academy practice app

Use the Rahul Shetty Academy practice app at:

https://rahulshettyacademy.com/client/

Create or use your own practice account on that site.

The supplied `playwright.config.js` defines Chromium, Google Chrome, Firefox,
and WebKit projects. It retries failed tests once, captures traces, and writes
the HTML, JSON, JUnit, blob, and Allure reports.

Copy the example environment file:

```powershell
Copy-Item .env.example .env
```

Add your practice account details:

```text
USER_EMAIL=your-practice-account-email
USER_PASSWORD=your-practice-account-password
```

Do not commit `.env`. It is ignored by Git and must contain only local practice
credentials.

The test only creates a practice order and removes it during cleanup.

## Day 19 topics

### API methods

- `GET` reads data.
- `POST` creates or submits data.
- `PUT` updates existing data.
- `DELETE` removes data.

### API testing

- Playwright's `request` fixture sends API calls without a browser page.
- API requests can use JSON request data and receive JSON responses.
- Headers carry extra details such as an authorization token.
- A token is returned after login and sent with later requests.
- API setup can create test data before the browser verifies it.
- `test.afterEach` can remove test data after a failed or successful test.

### Status codes

- `200`: the request worked.
- `400`: the request or supplied data was not acceptable.
- `401`: the request was not authenticated.
- `500`: the server reported an unexpected problem.

## Project structure

```text
Day 19/
|-- .env.example
|-- .gitignore
|-- package.json
|-- package-lock.json
|-- playwright.config.js
|-- README.md
`-- tests/
    `-- api-order.spec.js
```

`playwright.config.js` is the only configuration file. It defines Chromium,
Google Chrome, Firefox, and WebKit projects.

## Installation

```powershell
npm install
npx playwright install chromium firefox webkit
npx playwright install chrome
```

## Run tests

Running the default test command runs the configured Playwright tests:

```powershell
npm test
```

The Day 19 scripts run headless unless the headed script is selected.

### Run every configured browser

```powershell
npm run test:api-order:headless
```

### Run Chromium

```powershell
npm run test:api-order:chromium:headless
npm run test:api-order:chromium:headed
```

### Run Google Chrome

```powershell
npm run test:api-order:chrome:headless
npm run test:api-order:chrome:headed
```

### Run Firefox

```powershell
npm run test:api-order:firefox:headless
npm run test:api-order:firefox:headed
```

### Run WebKit

```powershell
npm run test:api-order:webkit:headless
npm run test:api-order:webkit:headed
```

The authenticated order test requires practice credentials in `.env`.

## Example cases

### `api-order.spec.js`

- Log in through the API.
- Read the token from the login response.
- Request the product list.
- Create an order through the API.
- Read the created order details.
- Store the token in browser `localStorage`.
- Verify the order ID on the My Orders page.
- Delete the order in `test.afterEach`.
- Run an API-only request without a token and expect `401`.

The order flow contains these steps:

1. Send a login request with `USER_EMAIL` and `USER_PASSWORD`.
2. Read the JSON response and save the token.
3. Send the token in the `Authorization` header.
4. Request the product list and choose the first product.
5. Create an order using the selected product ID.
6. Read the created order details with a separate `GET` request.
7. Put the token in browser `localStorage` before the My Orders page loads.
8. Check that the order ID is visible in the UI.
9. Delete the order in `test.afterEach`, even if a later check fails.

## Direct Playwright commands

```powershell
npx playwright test tests/api-order.spec.js --project=chromium
npx playwright test tests/api-order.spec.js --headed --project=google-chrome
npx playwright test tests/api-order.spec.js --project=firefox
npx playwright test tests/api-order.spec.js --project=webkit
```

## Try the failure example

Remove the `Authorization` header from the product-list request and run the
test. The API should return `401`, showing why later requests need the login
token.

## Practice exercises

- Print the order details and identify its fields.
- Remove the `Authorization` header from a request and inspect the `401`.
- Use an intentionally incorrect password and inspect the login `400`.
- Temporarily remove `await` before `.json()` and observe why the JSON must be
  awaited.
- Check how the browser behaves with and without `page.addInitScript`.
- Change an assertion to fail and confirm `test.afterEach` still deletes the
  order.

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

The existing Playwright configuration controls the browser projects and report
locations.

## Common problems

| Problem | What to check |
|---|---|
| Login returns `400` | Check `.env` and the practice account details. |
| API returns `401` | Send the token in the `Authorization` header. |
| The token is undefined | Add `await` before `.json()`. |
| The browser still shows login | Store the token before `page.goto`. |
| The order remains after failure | Keep the delete request in `test.afterEach`. |
| An API path returns `404` | Compare the request path with the practice app's API. |

## Author

- LinkedIn: [linkedin.com/in/sumit-saha11](https://www.linkedin.com/in/sumit-saha11)
- GitHub: [github.com/sumit-saha-11](https://github.com/sumit-saha-11)
