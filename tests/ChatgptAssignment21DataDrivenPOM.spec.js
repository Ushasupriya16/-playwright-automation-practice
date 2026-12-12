const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const invalidCredentials = [
  {
    username: 'tomsmith',
    password: 'WrongPassword123',
    expectedMessage: 'Your password is invalid!'
  },
  {
    username: 'wronguser',
    password: 'SuperSecretPassword!',
    expectedMessage: 'Your username is invalid!'
  }
];
for (const data of invalidCredentials) {

  test(`Verify invalid login for ${data.username}`, async ({ page }) => {

    // Step 1: Create LoginPage object
 const loginPage = new LoginPage(page);
    // Step 2: Open login page
await loginPage.open();
    // Step 3: Call login method using data
await loginPage.login(data.username, data.password);
    // Step 4: Verify expected error message
await expect(loginPage.flashMessage)
  .toContainText(data.expectedMessage);
  });

}