const { test, expect } = require('@playwright/test');
test('Verify successful login', async ({ page }) => {
await page.goto("https://the-internet.herokuapp.com/login");
await page.locator("#username").fill("tomsmith");
await page.getByLabel("Password").fill("SuperSecretPassword!");
await page.getByRole("button",{name: "Login"}).click();
await expect(page.getByText("You logged into a secure area!")).toBeVisible();
});