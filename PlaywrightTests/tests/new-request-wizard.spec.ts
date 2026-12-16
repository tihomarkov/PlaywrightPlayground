import path from 'path';
import { test, expect } from '@playwright/test';

const validPhotoPath = path.join(__dirname, 'fixtures', 'test-photo.png');

test.describe('New Request Wizard', () => {
  test('creates a new request through all 5 steps and verifies it in My Requests', async ({ page }, testInfo) => {
    const seq = String((Date.now() + testInfo.repeatEachIndex) % 100).padStart(2, '0');
    const requestTitle = `City Park Waste ${seq}`;

    // Login and open wizard
    await page.goto('/');
    await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('password123');
    await page.getByRole('button', { name: 'Login', exact: true }).click();
    await page.getByRole('link', { name: 'New Request' }).click();

    // Step 1: Basic Information
    await page.getByRole('textbox', { name: 'Request Title' }).fill(requestTitle);
    await page
      .getByRole('textbox', { name: 'Description' })
      .fill('There is currently a smell of waste in the city park. The city administration should take action and send a cleaning crew.');
    const dateOfRequest = page.getByRole('textbox', { name: 'Date of Request' });
    await dateOfRequest.fill('2026-12-08');
    await dateOfRequest.blur();
    await expect(dateOfRequest).toHaveValue('2026-12-08');
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: 'Waste Management' }).click();
    await page.getByRole('radio', { name: 'High' }).check();
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByRole('heading', { name: 'Step 2 of 5: Location Details' })).toBeVisible();

    // Step 2: Location Details
    await page.getByRole('textbox', { name: 'Street Address' }).fill('some street 6');
    await page.getByRole('textbox', { name: 'City' }).fill('some city');
    await page.getByRole('textbox', { name: 'Postal Code' }).fill('1700');
    // await page.getByRole('spinbutton', { name: 'GPS Coordinates' }).fill('34750');
    // await page.getByRole('spinbutton', { name: 'Longitude' }).fill('42');
    await page.getByRole('textbox', { name: 'Location Description' }).fill('some description');
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByRole('heading', { name: 'Step 3 of 5: Contact Information' })).toBeVisible();

    // Step 3: Contact Information
    await page.getByRole('textbox', { name: 'Email' }).fill('some@mail.com');
    await page.getByRole('textbox', { name: 'Phone' }).fill('0022335544');
    await page.getByRole('textbox', { name: 'Street Address' }).fill('same address');
    await page.getByRole('textbox', { name: 'City' }).fill('same city');
    await page.getByRole('textbox', { name: 'Postal Code' }).fill('1000');
    await page.getByRole('combobox', { name: 'Select affected services' }).click();
    await page.getByRole('option', { name: 'Garbage Collection' }).click();
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByRole('heading', { name: 'Step 4 of 5: Additional Details' })).toBeVisible();

    // Step 4: Additional Details
    await page.getByTestId('cs-new-request-image-upload').setInputFiles(validPhotoPath);
    await page.getByRole('checkbox', { name: 'I agree to the terms and conditions' }).check();
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByRole('heading', { name: 'Step 5 of 5: Review & Submit' })).toBeVisible();

    // Step 5: Review & Submit (soft assertions for entered values)
    await expect.soft(page.getByText(requestTitle)).toBeVisible();
    await expect.soft(page.getByText('Waste Management')).toBeVisible();
    await expect.soft(page.getByText('HIGH')).toBeVisible();
    await expect.soft(page.getByText('12/8/2026')).toBeVisible();
    await expect.soft(page.getByText('some street 6')).toBeVisible();
    await expect.soft(page.getByText('some city')).toBeVisible();
    await expect.soft(page.getByText('1700')).toBeVisible();
    await expect.soft(page.getByText('some description')).toBeVisible();
    await expect.soft(page.getByText('some@mail.com')).toBeVisible();
    await expect.soft(page.getByText('0022335544')).toBeVisible();

    await page.getByRole('button', { name: 'Submit Request' }).click();

    // Assert redirect to My Requests and verify the new request row is visible
    await expect(page).toHaveURL(/\/citizen\/requests$/);
    await expect(page.getByRole('cell', { name: requestTitle }).first()).toBeVisible();
  });

  test('shows validation error when required Request Title is missing', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('password123');
    await page.getByRole('button', { name: 'Login', exact: true }).click();
    await page.getByRole('link', { name: 'New Request' }).click();

    // Leave Request Title empty and fill remaining required Step 1 fields
    await page
      .getByRole('textbox', { name: 'Description' })
      .fill('There is currently a smell of waste in the city park. The city administration should take action and send a cleaning crew.');
    await page.getByRole('textbox', { name: 'Date of Request' }).fill('2026-12-08');
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: 'Waste Management' }).click();
    await page.getByRole('radio', { name: 'High' }).check();
    await page.getByRole('button', { name: 'Next' }).click();

    await expect(page.getByText('Title must be at least 5 characters').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Step 1 of 5: Basic Information' })).toBeVisible();
  });

  test('shows validation error when Request Title is too short', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('password123');
    await page.getByRole('button', { name: 'Login', exact: true }).click();
    await page.getByRole('link', { name: 'New Request' }).click();

    // Enter a title that is too short
    await page.getByRole('textbox', { name: 'Request Title' }).fill('Hi');
    await page
      .getByRole('textbox', { name: 'Description' })
      .fill('There is currently a smell of waste in the city park. The city administration should take action and send a cleaning crew.');
    await page.getByRole('textbox', { name: 'Date of Request' }).fill('2026-12-08');
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: 'Waste Management' }).click();
    await page.getByRole('radio', { name: 'High' }).check();
    await page.getByRole('button', { name: 'Next' }).click();

    await expect(page.getByText('Title must be at least 5 characters').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Step 1 of 5: Basic Information' })).toBeVisible();
  });

  test('shows validation error when uploading an invalid file type', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('password123');
    await page.getByRole('button', { name: 'Login', exact: true }).click();
    await page.getByRole('link', { name: 'New Request' }).click();

    // Step 1
    await page.getByRole('textbox', { name: 'Request Title' }).fill('Valid Request Title');
    await page
      .getByRole('textbox', { name: 'Description' })
      .fill('There is currently a smell of waste in the city park. The city administration should take action and send a cleaning crew.');
    await page.getByRole('textbox', { name: 'Date of Request' }).fill('2026-12-08');
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: 'Waste Management' }).click();
    await page.getByRole('radio', { name: 'High' }).check();
    await page.getByRole('button', { name: 'Next' }).click();

    // Step 2
    await page.getByRole('textbox', { name: 'Street Address' }).fill('some street 6');
    await page.getByRole('textbox', { name: 'City' }).fill('some city');
    await page.getByRole('textbox', { name: 'Postal Code' }).fill('1700');
    await page.getByRole('spinbutton', { name: 'GPS Coordinates' }).fill('34750');
    await page.getByRole('spinbutton', { name: 'Longitude' }).fill('-0.000001');
    await page.getByRole('textbox', { name: 'Location Description' }).fill('some description');
    await page.getByRole('button', { name: 'Next' }).click();

    // Step 3
    await page.getByRole('textbox', { name: 'Email' }).fill('some@mail.com');
    await page.getByRole('textbox', { name: 'Phone' }).fill('0022335544');
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByRole('heading', { name: 'Step 4 of 5: Additional Details' })).toBeVisible();

    // Step 4: Upload a non-image file
    await page.getByTestId('cs-new-request-image-upload').setInputFiles({
      name: 'test-photo.png',
      mimeType: 'application/pdf',
      buffer: Buffer.from('plain text content'),
    });

    await expect(page.getByText('Please upload an image file (JPG, PNG, GIF)')).toBeVisible();
  });
});