import { test, expect } from '@playwright/test';
import fs from 'node:fs/promises';

test('opens a new tab', async ({ page }) => {
  await page.setContent('<a href="about:blank" target="_blank">Open help</a>');

  // Wait for the new tab before clicking the link.
  const tabPromise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Open help' }).click();
  const tab = await tabPromise;

  await expect(tab).toHaveURL('about:blank');
});

test('finds a button inside an iframe', async ({ page }) => {
  await page.setContent('<iframe id="pay" srcdoc="<button>Pay now</button>"></iframe>');

  // frameLocator enters the iframe, then the button is found inside it.
  const frame = page.frameLocator('#pay');
  await expect(frame.getByRole('button', { name: 'Pay now' })).toBeVisible();
});

test('finds a button inside open Shadow DOM', async ({ page }) => {
  await page.setContent('<div id="box"></div>');

  // Create open Shadow DOM and put a button inside it.
  await page.evaluate(() => {
    const box = document.querySelector('#box');
    const shadow = box.attachShadow({ mode: 'open' });
    shadow.innerHTML = '<button>Hidden inside</button>';
  });

  await expect(page.getByRole('button', { name: 'Hidden inside' })).toBeVisible();
});

test('uploads a file', async ({ page }) => {
  await page.setContent('<input type="file" id="cv">');
  const fileInput = page.locator('#cv');

  // Give the file input a file made inside the test.
  await fileInput.setInputFiles({
    name: 'cv.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('My CV'),
  });

  await expect(fileInput).toHaveValue(/cv\.txt$/);
});

test('uploads a file through a file chooser', async ({ page }) => {
  await page.setContent(`
    <button onclick="document.querySelector('#cv').click()">Upload</button>
    <input type="file" id="cv" hidden>
  `);

  // Wait for the file chooser, then set the file.
  const chooserPromise = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Upload' }).click();
  const chooser = await chooserPromise;
  await chooser.setFiles({
    name: 'cv.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('My CV'),
  });

  await expect(page.locator('#cv')).toHaveValue(/cv\.txt$/);
});

test('downloads a file', async ({ page }, testInfo) => {
  await page.setContent(
    '<a download="report.txt" href="data:text/plain,Playwright report">Get report</a>'
  );

  // Wait for the download, then save and read the file.
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Get report' }).click();
  const download = await downloadPromise;
  const filePath = testInfo.outputPath('report.txt');

  expect(download.suggestedFilename()).toBe('report.txt');
  await download.saveAs(filePath);
  await expect(fs.readFile(filePath, 'utf8')).resolves.toBe('Playwright report');
});

test('accepts an alert dialog', async ({ page }) => {
  await page.setContent('<button onclick="alert(\'Notice\')">Show alert</button>');

  // Accept the alert before clicking the button.
  page.once('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: 'Show alert' }).click();
});

test('accepts a confirm dialog', async ({ page }) => {
  await page.setContent('<button onclick="confirm(\'Delete?\')">Delete</button>');

  // Accept the confirm dialog before clicking the button.
  page.once('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: 'Delete' }).click();
});

test('answers a prompt dialog', async ({ page }) => {
  await page.setContent('<button onclick="prompt(\'Your name?\')">Enter name</button>');

  // Give the prompt a name and accept it.
  page.once('dialog', (dialog) => dialog.accept('Sumit'));
  await page.getByRole('button', { name: 'Enter name' }).click();
});
