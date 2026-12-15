
const { test, expect } = require('@playwright/test');

test('Open Google Website', async ({ page }) => {

    await page.goto('https://www.google.com');

    await expect(page).toHaveTitle(/Google/);

    console.log('Google opened successfully');

    await page.pause();

});
