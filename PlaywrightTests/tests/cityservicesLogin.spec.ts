import { test, expect } from '@playwright/test';

test('Login page shows all fields', async ({ page }) => {
  // Arrange
  await page.goto('/');

  const email = page.getByTestId('cs-login-email').getByRole('textbox');

  const password = page.getByTestId('cs-login-password').getByRole('textbox');

  const loginButton = page.getByTestId('cs-login-submit');

  // Assert
  await expect(email).toBeVisible();
  await expect(password).toBeVisible();
  await expect(loginButton).toBeVisible();

});

test('Login as Citizen', async ({ page }) => {
  await page.goto('/');

  //Act
  // Enter the correct data in username and password fields
  await page.getByTestId('cs-login-email').getByRole('textbox').fill('john@example.com');
  await page.getByTestId('cs-login-password').getByRole('textbox').fill('password123');
  
  //Click the Login button
  await page.getByTestId('cs-login-submit').click();
  

  //Assert 
  // Assert
  await expect(page).toHaveURL('http://localhost:5173/');
  await expect(page.getByTestId('cs-user-menu-button')).toBeVisible();

});

test('Invalid login shows an Alert error message', async ({ page }) => {
  // Arrange
  await page.goto('/');

  // Act
  // Fill the incorrectEmail and correct password
  await page.getByTestId('cs-login-email').getByRole('textbox').fill('johnWrong@example.com');
  await page.getByTestId('cs-login-password').getByRole('textbox').fill('password123');

  // Click the Login button
  await page.getByTestId('cs-login-submit').click();

  // Assert
  // Verify that the error message is visible
  const errorMessage = page.getByTestId('cs-login-error');

  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toContainText('Invalid email or password');
});