import { type Page, expect, test } from '@playwright/test';

/**
 * A title no other test (or earlier run) has used, so tests never find each other's data.
 * Example: uniqueTitle('Broken street light') -> "Broken street light mj3k2x1a-0"
 */
export function uniqueTitle(prefix = 'Test request'): string {
  return `${prefix} ${Date.now().toString(36)}-${test.info().workerIndex}`;
}

/**
 * Submits a valid service request through all 5 steps of the New Request wizard.
 * Assumes the citizen is already logged in.
 */
export async function submitRequest(page: Page, title: string): Promise<void> {
  await page.getByRole('link', { name: 'New Request' }).click();

  // Step 1: Basic Information
  await page.getByRole('textbox', { name: 'Title' }).fill(title);
  await page
    .getByRole('textbox', { name: 'Description' })
    .fill('The street light in front of building 12 has been off for a week.');
  await page.getByRole('combobox').click();
  await page.getByRole('option', { name: 'Roads & Infrastructure' }).click();
  await page.getByRole('button', { name: 'Next' }).click();

  // Step 2: Location Details
  await page.getByRole('textbox', { name: 'Street Address' }).fill('12 Main St');
  await page.getByRole('textbox', { name: 'City' }).fill('Sofia');
  await page.getByRole('textbox', { name: 'Postal Code' }).fill('1000');
  await page.getByRole('textbox', { name: 'Location Description' }).fill('In front of the bakery');
  await page.getByRole('button', { name: 'Next' }).click();

  // Step 3: Contact Information
  await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');
  await page.getByRole('textbox', { name: 'Phone' }).fill('+359888123456');
  await page.getByRole('button', { name: 'Next' }).click();

  // Step 4: Additional Details
  await page.getByRole('checkbox', { name: 'I agree to the terms and conditions' }).check();
  await page.getByRole('button', { name: 'Next' }).click();

  // Step 5: Review & Submit
  await page.getByRole('button', { name: 'Submit Request' }).click();
  // The portal renders two identical success alerts (cs-form-submit-success and cs-submit-success)
  await expect(
    page.getByText('Your service request has been submitted successfully! Redirecting...').first()
  ).toBeVisible();
  await expect(page).toHaveURL('/citizen/requests');
}
