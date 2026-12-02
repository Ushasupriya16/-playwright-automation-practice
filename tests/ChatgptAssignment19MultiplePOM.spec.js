const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const SecureAreaPage = require('../pages/SecureAreaPage');

test('mulitple pageObjects for login page', async({page}) => {

const loginpagemulitple = new LoginPage(page);
await loginpagemulitple.open();


await loginpagemulitple.login('tomsmith', 'SuperSecretPassword!');

const secureArea = new SecureAreaPage(page);

await expect(secureArea.successMessage).toContainText('You logged into a secure area!');
await expect(secureArea.secureAreaHeading).toBeVisible();
await expect(secureArea.logoutLink).toBeVisible();

await secureArea.logout();

});