const { test, expect } = require('@playwright/test');

test('Verify editing text inside iframe', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/iframe');

  // Step 1: Locate the iframe
    const editorFrame = page.frameLocator('#mce_0_ifr');
  // Step 2: Locate the editor body inside iframe

    const editorBody = editorFrame.locator('body');
  // Step 3: Replace the existing text
    await editorBody.fill('Hello from Playwright');

  // Step 4: Verify the updated text
    await expect(editorBody).toHaveText('Hello from Playwright');
});