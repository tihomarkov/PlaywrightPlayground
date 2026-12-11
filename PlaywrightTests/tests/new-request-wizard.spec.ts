import { test, expect } from '@playwright/test';

test('completes steps 1 and 2 of New Request wizard', async ({ page }) => {
  await page.goto('/');
 
  await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');  
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByRole('button', { name: 'Login', exact: true }).click();
  await page.getByRole('link', { name: 'New Request' }).click(); 
  await page.getByRole('textbox', { name: 'Request Title' }).fill('A Smell in the City Park'); 
  await page.getByRole('textbox', { name: 'Description' }).fill('There is currently a smell of waste in the city park. The city administration should take action and send a cleaning crew.');
  await page.getByRole('textbox', { name: 'Date of Request' }).fill('2026-12-08');
  await page.getByRole('combobox').click();
  await page.getByRole('option', { name: 'Waste Management' }).click();  
  await page.getByRole('radio', { name: 'High' }).check(); 
  await page.getByRole('button', {name: 'Next'}).click();

  //Assert
  await expect(page.getByRole('heading', { name: 'Step 2 of 5: Location Details' })).toBeVisible();

  
  await page.getByRole('textbox', { name: 'Street Address' }).fill('some street 6');
  await page.getByRole('textbox', { name: 'City' }).fill('some city');  
  await page.getByRole('textbox', { name: 'Postal Code' }).fill('1700');  
  await page.getByRole('spinbutton', { name: 'GPS Coordinates' }).fill('34750');  
  await page.getByRole('spinbutton', { name: 'Longitude' }).fill('-0.000001');   
  await page.getByRole('textbox', { name: 'Location Description' }).fill('some description');
  await page.getByRole('button', {name: 'Next'}).click();

  //Assert
  await expect(page.getByRole('heading', { name: 'Step 3 of 5: Contact Information' })).toBeVisible();
});