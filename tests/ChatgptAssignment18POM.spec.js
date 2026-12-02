const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
test('Verify successful login using POM', async ({ page }) => {

  // Step 1: Navigate to login page
 

  // Step 2: Create LoginPage object
  const loginPage = new LoginPage(page);

  await loginPage.open();

  // Step 3: Call reusable login method
  await loginPage.login('tomsmith', 'SuperSecretPassword!');

  // Step 4: Verify successful login
  await expect(loginPage.flashMessage)
    .toContainText('You logged into a secure area!');

});



test('Verify invalid login using POM', async ({ page }) => {

  // Step 1: Navigate to login page
  

  // Step 2: Create LoginPage object
  const loginPage = new LoginPage(page);
  await loginPage.open();

  // Step 3: Call reusable login method
  await loginPage.login('tomsmith', 'WrongPassword123');

  // Step 4: Verify successful login
  await expect(loginPage.flashMessage)
    .toContainText('Your password is invalid!');

});