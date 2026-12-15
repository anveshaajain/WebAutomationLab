const{test,expect} = require('@playwright/test');

test("My First Playwright Test", async ({page}) => {

    await page.goto('https://www.google.com');

    await expect(page).toHaveTitle(/Google/);

    console.log('Google opened successfully');

});

