const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

const invalidCredentials = require('../test-data/invalidLoginData.json');

for (const data of invalidCredentials) {

  test(`Verify invalid login for ${data.username}`, async ({ page }) => {

    const loginPage = new LoginPage(page);
  
await loginPage.open();
   
await loginPage.login(data.username, data.password);
  
await expect(loginPage.flashMessage)
  .toContainText(data.expectedMessage);

  });

}