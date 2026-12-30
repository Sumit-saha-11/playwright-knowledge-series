# Playwright Knowledge Series - Day 20

This project contains beginner-friendly examples for **Network Mocking** in the 30-day Playwright 0 to Expert series.

The examples use the Rahul Shetty Academy practice app and keep the existing Playwright configuration unchanged.

## Purpose

Network mocking lets a test take control of a browser request and decide what answer the app receives. It is useful for testing server errors, slow responses, empty data, failed connections, and other hard-to-create states without changing the real app.

The practice app is:

`https://rahulshettyacademy.com/client/#/auth/login`

Practice credentials used in the examples:

- Email: `a@test.com`
- Password: `Test1234`

## Topics covered

### Request matching

`page.route(pattern, handler)` watches requests whose URL matches the pattern. Patterns such as `**/api/ecom/auth/login` and `**/get-orders***` match the login and orders APIs.

### Fulfill

`route.fulfill({ status, contentType, body })` sends a test-created response instead of allowing the real server answer.

### Abort

`route.abort()` cuts the request. This models a network failure or a blocked resource.

### Continue

`route.continue()` lets the real request reach the server. It can also add or change headers before continuing.

### Slow responses

Waiting inside a route handler before calling `route.fulfill()` lets a test model a slow server.

### Reusable helpers

`helpers/mockApi.js` contains a small `mockApi` helper so repeated mock setup stays easy to read.

### Saved replies

`page.routeFromHAR()` replays a saved login response from `hars/login-error.har`.
Setting `update: true` records live traffic to a HAR file instead.

### Live connections

`page.routeWebSocket()` controls a WebSocket connection. The example sends `hello` and receives a mock reply.

## Project structure

```text
Day 20/
|-- playwright.config.js
|-- package.json
|-- package-lock.json
|-- README.md
|-- helpers/
|   `-- mockApi.js
|-- hars/
|   `-- login-error.har
`-- tests/
    `-- network-mocking.spec.js
```

## Installation

```powershell
npm install
npx playwright install
```

To install Google Chrome for the existing Chromium project:

```powershell
npx playwright install chrome
```

## Run tests

The project keeps the existing Chromium/Google Chrome configuration. Run the lesson headlessly:

```powershell
npm run test:mock:chromium:headless
```

Run it headed when inspecting browser behavior:

```powershell
npm run test:mock:chromium:headed
```

The all-browser scripts run every configured browser project:

```powershell
npm run test:mock:all:headless
npm run test:mock:all:headed
```

Direct examples:

```powershell
npx playwright test tests/network-mocking.spec.js --project=chromium
npx playwright test tests/network-mocking.spec.js --headed --project=chromium
npx playwright test tests/network-mocking.spec.js --project=chromium --project=chromium-bundled --project=firefox --project=webkit
```

## Example cases

- Fulfill the login API with HTTP 500 and a server-error message.
- Change the login mock to HTTP 401 and verify its status and `Session expired` response body.
- Remove a mock with `page.unroute()` and continue with the real server.
- Abort the login request.
- Continue the login request through the real server.
- Add a test header and continue.
- Delay a mock response.
- Block image requests.
- Fulfill the orders API with an empty list.
- Replay a saved response from HAR.
- Record live login traffic to a HAR file with `update: true`.
- Return a mock WebSocket reply.

## Reports

Playwright output is written to ignored folders:

- `playwright-report/`
- `reports/`
- `test-results/`

## Important notes

- `page.route()` belongs on the page before the request is sent.
- Every test gets a fresh page and a fresh set of routes.
- A mock proves only how the screen reacts. Keep a few tests on the real server.
- The lesson uses only practice data.

## Author

- LinkedIn: [linkedin.com/in/sumit-saha11](https://www.linkedin.com/in/sumit-saha11)
- GitHub: [github.com/sumit-saha-11](https://github.com/sumit-saha-11)