const {test, expect} = require('@playwright/test');

test('Form Submission Automation', async ({page}) => {

    await page.goto('https//demoqa.com/automation-practice-form');

    console.log('Step 1: Practice form opened');

    await page.locator('#FristName').fill('Anvesha');

    console.log('Frist entered');

    console.log('Step 2: Frist name entered');

    await page.locator('#lastName').fill('Jain');

    console.log('Step 3: Last name entered');

    await page.locator('#password').fill('SuperSecretPassword!');

    console.log('Password entered');

    await page.locator('button[type="submit"]').click();

    console.log('Login button clicked');

    await expect (page.locator('#flash'))
    .toContainText('You logged into a secure area!');

    console.log('Success message verfified');

    await expect(page.locator('a[href="/logout"]')).toBeVisible();

    console.log('Logout button verified');

    console.log('Login Automation Completed Successfully!');

    await page.waitForTimeout(10000);


});