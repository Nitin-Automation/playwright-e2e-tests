import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // Launch URl
;await page.goto('https://katalon-demo-cura.herokuapp.com/');

//click on make appointment
await page.getByRole('link', { name: 'Make Appointment' }).click();
await expect(page.getByText('Please login to make')).toBeVisible();

// login 
await page.getByLabel('Username').fill('John Doe');
await page.getByLabel('Password').fill('ThisIsNotAPassword');
await page.getByRole('button', { name: 'Login' }).click();

//Assert text
await expect(page.locator('h2')).toContainText('Make Appointment');

})