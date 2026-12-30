export async function mockApi(page, url, status, body) {
  // Watch the requested URL. The app will receive this fake response
  // instead of contacting the real server.
  await page.route(url, async (route) => {
    await route.fulfill({
      status,
      contentType: 'application/json',
      // JSON must be a string when it is passed to route.fulfill().
      body: JSON.stringify(body),
    });
  });
}
