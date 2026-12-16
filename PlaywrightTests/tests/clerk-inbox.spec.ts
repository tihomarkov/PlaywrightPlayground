import { test, expect } from '@playwright/test';

test.describe('Clerk Inbox', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.getByTestId('cs-prefill-clerk').click();
    await page.getByRole('button', { name: 'Login', exact: true }).click();
    await page.getByRole('link', { name: 'Inbox' }).click();
    await expect(page).toHaveURL(/\/clerk\/inbox/);
  });

  test('displays the list of requests in Clerk Inbox @smoke', async ({ page }) => {
    const requestItems = page.locator('[data-testid^="cs-inbox-request-"]');

    await test.step('Verify Inbox heading and request list are visible', async () => {
      await expect(page.getByRole('heading', { name: 'Inbox' })).toBeVisible();
      await expect(requestItems.first()).toBeVisible();
    });
  });

  test('filters requests by status in Clerk Inbox', async ({ page }) => {
    const requestItems = page.locator('[data-testid^="cs-inbox-request-"]');

    await test.step('Select "Submitted" from the Status filter', async () => {
      await page.getByRole('combobox').first().click();
      await page.getByRole('option', { name: 'Submitted' }).click();
    });

    await test.step('Verify all visible requests have status "Submitted"', async () => {
      await expect(requestItems.first()).toBeVisible();
      await expect(requestItems.filter({ hasNotText: 'Submitted' })).toHaveCount(0);
    });
  });

  test('opens a request from Clerk Inbox and displays details', async ({ page }) => {
    const firstRequest = page.locator('[data-testid^="cs-inbox-request-"]').first();

    await test.step('Verify placeholder is shown before selecting a request', async () => {
      await expect(page.getByText('Select a request to view details')).toBeVisible();
    });

    await test.step('Click the first request and verify details panel opens', async () => {
      await firstRequest.click();
      await expect(page.getByText('Select a request to view details')).toBeHidden();
    });
  });
});