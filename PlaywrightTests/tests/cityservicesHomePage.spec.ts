import { test, expect } from '@playwright/test';

test('City Services Home Page has title: City Services Portal', async ({ page }) => {
  await page.goto('/');

  // Expect page title to be Citi Services Portal.
  await expect(page).toHaveTitle(/City Services Portal/);
});