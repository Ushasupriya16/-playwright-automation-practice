const { test, expect } = require('@playwright/test');

test('Verify opening a new browser tab', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/windows');

  // Step 1: Wait for the popup event
    const popupPromise = page.waitForEvent('popup')

  // Step 2: Click the Click Here link
    await page.getByRole("link",{ name: 'Click Here' }).click();


  // Step 3: Capture the new page
  const newPage = await popupPromise;

  // Step 4: Verify page title
 await expect(newPage).toHaveTitle("New Window")
  // Step 5: Verify heading
        await expect(newPage.getByRole('heading', { name: 'New Window' })).toBeVisible();
});