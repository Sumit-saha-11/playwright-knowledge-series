import { test, expect } from '@playwright/test';
import { mockApi } from '../helpers/mockApi.js';

const appUrl = 'https://rahulshettyacademy.com/client/#/auth/login';
const loginApi = '**/api/ecom/auth/login';

// Open the app and submit the practice login.
async function login(page) {
  await page.goto(appUrl);
  await page.getByPlaceholder('email@example.com').fill('a@test.com');
  await page.getByPlaceholder('enter your passsword').fill('Test1234');
  await page.getByRole('button', { name: 'Login' }).click();
}

// Submit login and return the API response.
async function loginResponse(page) {
  const responsePromise = page.waitForResponse((response) =>
    response.url().includes('/api/ecom/auth/login')
  );
  await login(page);
  return responsePromise;
}

test.describe('Day 20 network mocking', () => {
  test('fulfills a login request with a server error', async ({ page }) => {
    await mockApi(page, loginApi, 500, { message: 'Server is down' });
    await login(page);

    await expect(page.getByText('Server is down')).toBeVisible();
  });

  test('fulfills a login request with an expired session', async ({ page }) => {
    await mockApi(page, loginApi, 401, { message: 'Session expired' });
    const response = await loginResponse(page);

    expect(response.status()).toBe(401);
    await expect(response.json()).resolves.toEqual({ message: 'Session expired' });
  });

  test('aborts a login request to simulate a network failure', async ({ page }) => {
    await page.goto(appUrl);
    await page.route(loginApi, (route) => route.abort('failed'));
    await login(page);

    await expect(page).toHaveURL(/auth\/login/);
  });

  test('continues a request through the real server', async ({ page }) => {
    await page.route(loginApi, (route) => route.continue());
    const response = await loginResponse(page);

    expect(response.status()).toBeGreaterThanOrEqual(200);
  });

  test('removes a mock and lets the real server answer', async ({ page }) => {
    await mockApi(page, loginApi, 500, { message: 'Server is down' });
    await page.unroute(loginApi);
    const response = await loginResponse(page);

    expect(response.status()).toBeGreaterThanOrEqual(200);
  });

  test('adds an extra header while continuing the real request', async ({ page }) => {
    await page.route(loginApi, (route) =>
      route.continue({
        headers: {
          ...route.request().headers(),
          'x-playwright-mock': 'yes',
        },
      })
    );
    const response = await loginResponse(page);

    expect(response.status()).toBeGreaterThanOrEqual(200);
  });

  test('waits before fulfilling a slow-server response', async ({ page }) => {
    await page.route(loginApi, async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 3000));
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Server is down' }),
      });
    });
    await login(page);

    await expect(page.getByText('Server is down')).toBeVisible();
  });

  test('blocks picture requests', async ({ page }) => {
    await page.route('**/*.{png,jpg,jpeg}', (route) => route.abort());
    await page.goto(appUrl);

    await expect(page.getByRole('heading', { name: 'Log in' })).toBeVisible();
  });

  test('fulfills an orders request with an empty list', async ({ page }) => {
    await page.route('**/get-orders***', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ data: [] }),
      })
    );
    await page.goto(appUrl);

    const result = await page.evaluate(async () => {
      const response = await fetch(
        'https://rahulshettyacademy.com/api/ecom/api/orders/get-orders-for-user/a@test.com'
      );
      return response.json();
    });

    expect(result.data).toEqual([]);
  });

  test('replays a saved login error from HAR', async ({ page }) => {
    await page.routeFromHAR('hars/login-error.har', {
      url: loginApi,
      notFound: 'fallback',
    });
    await login(page);

    await expect(page.getByText('Server is down')).toBeVisible();
  });

  test('records live login traffic to a HAR file', async ({ page }, testInfo) => {
    await page.routeFromHAR(testInfo.outputPath('live-login.har'), {
      url: loginApi,
      update: true,
    });
    const response = await loginResponse(page);

    expect(response.status()).toBeGreaterThanOrEqual(200);
  });

  test('uses a mock WebSocket reply', async ({ page }) => {
    await page.routeWebSocket('wss://example.test/chat', (socket) => {
      socket.onMessage((message) => {
        if (message === 'hello') socket.send('hello');
      });
    });
    await page.goto(appUrl);

    const reply = await page.evaluate(
      () =>
        new Promise((resolve) => {
          const socket = new WebSocket('wss://example.test/chat');
          socket.onopen = () => socket.send('hello');
          socket.onmessage = (event) => {
            resolve(event.data);
            socket.close();
          };
        })
    );

    expect(reply).toBe('hello');
  });
});
