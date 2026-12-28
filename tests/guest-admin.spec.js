import { test, expect } from '@playwright/test';

// The public practice website used in the lesson.
const SITE = 'https://automationintesting.online';

// The API is only used to wait until the shared demo saves the message.
async function messageIsSaved(page, subject) {
  const response = await page.request.get(`${SITE}/ui-api/message`);
  const { messages } = await response.json();

  return messages.some((message) => message.subject === subject);
}

test('admin sees the guest message', async ({ browser }) => {
  // Each context is a separate browser session with separate cookies.
  const guestContext = await browser.newContext();
  const adminContext = await browser.newContext();

  // One page belongs to the guest and one belongs to the admin.
  const guestPage = await guestContext.newPage();
  const adminPage = await adminContext.newPage();

  // A unique subject makes this test run easy to find.
  const subject = `Room question ${Date.now()}`;

  try {
    // 1. Open the guest page and submit a contact message.
    await guestPage.goto(SITE);
    await guestPage.getByTestId('ContactName').fill('Test Guest');
    await guestPage.getByTestId('ContactEmail').fill('guest@example.com');
    await guestPage.getByTestId('ContactPhone').fill('01234567890');
    await guestPage.getByTestId('ContactSubject').fill(subject);
    await guestPage
      .getByTestId('ContactDescription')
      .fill('Is a room free for two nights next week?');
    await guestPage.getByRole('button', { name: 'Submit' }).click();

    // Confirm that the guest submitted the form successfully.
    await expect(
      guestPage.getByText('Thanks for getting in touch'),
    ).toBeVisible();

    // 2. Log in on the admin page from the second context.
    await adminPage.goto(`${SITE}/admin`);
    await adminPage.locator('#username').fill('admin');
    await adminPage.locator('#password').fill('password');
    await adminPage.getByRole('button', { name: 'Login' }).click();

    // Confirm that the admin login worked.
    await expect(adminPage.getByText('Logout')).toBeVisible();

    // 3. Wait until the shared demo has published the guest message.
    await expect.poll(() => messageIsSaved(adminPage, subject), {
      timeout: 30_000,
    }).toBe(true);

    // Open the admin messages and find the guest's unique subject.
    await adminPage.goto(`${SITE}/admin/message`, {
      waitUntil: 'commit',
    });
    await expect(adminPage.getByText(subject, { exact: true })).toBeVisible({
      timeout: 30_000,
    });

    // 4. Check that the guest context is still logged out.
    await guestPage.goto(`${SITE}/admin`);
    await expect(guestPage.locator('#username')).toBeVisible();
  } finally {
    // Close both sessions when the test finishes or fails.
    await guestContext.close();
    await adminContext.close();
  }
});
