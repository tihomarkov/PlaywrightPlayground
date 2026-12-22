import { test, expect } from '@playwright/test';
import { loginAs, credentialsOf } from '../helpers/auth';
import { submitRequest, uniqueTitle } from '../helpers/requests';
// SCENARIO.md, step 2: write these tests. Replace each test.fixme with test and fill in the body.
// You may split them into several files (one per feature) and rename them; keep them in tests/scenario/.

test.describe('Login', () => {
  test('shows an error for a wrong password and stays on the login page', async ({ page }) => {
    const { email } = credentialsOf('Citizen');

    await page.goto('/login');
    await page.getByLabel('Email').fill(email);
    await page.getByLabel('Password').fill('wrongpassword123');
    await page.getByRole('button', { name: 'Login', exact: true }).click();

    await expect(page.getByText('Invalid email or password')).toBeVisible();
    await expect(page).toHaveURL('/login');
  });
});

test.describe('New request wizard', () => {
  test('keeps the citizen on step 1 when the title is too short', async ({ page }) => {
    await loginAs(page, 'Citizen');
    await page.getByRole('link', { name: 'New Request' }).click();

    // Type a 4-character title (minimum is 5)
    await page.getByRole('textbox', { name: 'Title' }).fill('Lamp');
    await page.getByRole('button', { name: 'Next' }).click();

    await expect(page.getByText('Title must be at least 5 characters', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Step 1 of 5: Basic Information' })).toBeVisible();
  });
});

test.describe('My Requests', () => {
  test('shows a newly submitted request as submitted', async ({ page }) => {
    const title = uniqueTitle('Broken street light');

    await loginAs(page, 'Citizen');
    await submitRequest(page, title);

    // Use the first search box in the Filter Requests panel
    await page.getByPlaceholder('Search requests').fill(title);

    // Select only data rows (the header row does not contain cell)
    const dataRows = page.getByRole('row').filter({ has: page.getByRole('cell') });

    await expect(dataRows).toHaveCount(1);
    await expect(dataRows).toContainText(title);
    await expect(dataRows).toContainText('Submitted');
  });

  test('opens the details of a request from the list', async ({ page }) => {
    const title = uniqueTitle('Broken street light');

    await loginAs(page, 'Citizen');
    await submitRequest(page, title);

    await page.getByPlaceholder('Search requests').fill(title);

    const requestRow = page.getByRole('row').filter({ has: page.getByRole('cell') });
    await expect(requestRow).toHaveCount(1);

    await requestRow.getByRole('button', { name: 'View Details' }).click();

    await expect(page).toHaveURL(/\/request\/.+/);
    await expect(page.getByText(title)).toBeVisible();
  });
});
