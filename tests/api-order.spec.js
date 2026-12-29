// Load USER_EMAIL and USER_PASSWORD from the local .env file.
import 'dotenv/config';

import { test, expect } from '@playwright/test';


const API = 'https://rahulshettyacademy.com/api/ecom';
const ORDERS_PAGE = 'https://rahulshettyacademy.com/client/#/dashboard/myorders';


test.describe('Create an order with the API', () => {
  let orderId;
  let authHeaders;


  test.afterEach(async ({ request }) => {
    // Remove the practice order after the test, even if a check above failed.
    if (!orderId) {
      return;
    }

    const orderToDelete = orderId;
    orderId = undefined;

    // Request 5: send a separate DELETE request to clean up the practice order.
    const deleteUrl = `${API}/order/delete-order/${orderToDelete}`;
    const deleteOptions = { headers: authHeaders };
    const deleteResponse = await request.delete(deleteUrl, deleteOptions);

    console.log('Order cleanup response:', deleteResponse.status());

    expect(deleteResponse.ok()).toBeTruthy();
  });


  
  test('the order appears in My Orders', async ({ page, request }) => {
    // Read the account details from the local .env file.
    const userEmail = process.env.USER_EMAIL;
    const userPassword = process.env.USER_PASSWORD;

    if (!userEmail || !userPassword) {
      throw new Error(
        'Add USER_EMAIL and USER_PASSWORD to .env before running the order test.',
      );
    }

    // Request 1: log in with a separate POST request.
    const loginUrl = `${API}/auth/login`;

    const loginData = {
      userEmail,
      userPassword,
    };

    const loginResponse = await request.post(loginUrl, {
      data: loginData,
    });

    // Read the login response JSON and save the token for later requests.
    const loginBody = await loginResponse.json();

    console.log('Login response:', JSON.stringify(loginBody, null, 2));

    expect(loginResponse.ok()).toBeTruthy();
    expect(loginBody.token).toBeTruthy();

    const token = loginBody.token;
    authHeaders = { Authorization: token };

    // Request 2: get the product list with its own POST request.
    const productUrl = `${API}/product/get-all-products`;

    const productOptions = {
      headers: authHeaders,
      data: {},
    };

    const productResponse = await request.post(productUrl, productOptions);

    expect(productResponse.ok()).toBeTruthy();

    // Read the product-list JSON and choose the first product.
    const productList = await productResponse.json();

    expect(Array.isArray(productList.data)).toBe(true);
    expect(productList.data.length).toBeGreaterThan(0);

    const productId = productList.data[0]._id;
    expect(productId).toBeTruthy();

    // Request 3: create the order with a separate POST request.
    const createUrl = `${API}/order/create-order`;

    const createOptions = {
      headers: authHeaders,
      data: {
        orders: [{ country: 'India', productOrderedId: productId }],
      },
    };

    const createResponse = await request.post(createUrl, createOptions);

    // Read the new order ID so the cleanup request can use it later.
    const createBody = await createResponse.json();

    console.log('Order creation response:', JSON.stringify(createBody, null, 2));

    expect(createResponse.ok()).toBeTruthy();
    expect(Array.isArray(createBody.orders)).toBe(true);
    expect(createBody.orders.length).toBeGreaterThan(0);

    orderId = String(createBody.orders[0]);

    // Request 4: read the order details with a separate GET request.
    const detailsUrl = `${API}/order/get-orders-details?id=${encodeURIComponent(orderId)}`;

    const detailsOptions = { headers: authHeaders };
    const detailsResponse = await request.get(detailsUrl, detailsOptions);

    expect(detailsResponse.status()).toBe(200);

    // Print the JSON so you can inspect the data returned by the API.
    const orderDetails = await detailsResponse.json();

    console.log('Order details:', JSON.stringify(orderDetails, null, 2));
    expect(JSON.stringify(orderDetails)).toContain(orderId);

    // 5. Store the token before the page loads, then check the order on screen.
    await page.addInitScript((authToken) => {
      localStorage.setItem('token', authToken);
    }, token);

    await page.goto(ORDERS_PAGE);
    await expect(page.getByText(orderId, { exact: true })).toBeVisible();
  });
});


test('an API-only request without a token is rejected', async ({ request }) => {
  // This is a separate API-only test. It does not open a browser page.
  const productUrl = `${API}/product/get-all-products`;

  const requestData = {
    data: {},
  };

  const response = await request.post(productUrl, requestData);

  expect(response.status()).toBe(401);
});
