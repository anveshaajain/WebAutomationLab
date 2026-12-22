
const { test, expect } = require('@playwright/test');

// Increase timeout for tests
test.setTimeout(120000);

// Common login URL
const URL = 'https://www.saucedemo.com/';

// Test Case 1: Invalid username and password
test('Negative Test 1 - Invalid Username and Password', async ({ page }) => {

    await page.goto(URL);

    await page.locator('#user-name').fill('wrong_user');
    await page.locator('#password').fill('wrong_password');

    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]')).toBeVisible();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Username and password do not match');

    console.log('Negative Test 1 Passed: Invalid credentials rejected');

});


// Test Case 2: Empty username and password
test('Negative Test 2 - Empty Username and Password', async ({ page }) => {

    await page.goto(URL);

    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]')).toBeVisible();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Username is required');

    console.log('Negative Test 2 Passed: Empty login fields rejected');

});


// Test Case 3: Invalid username
test('Negative Test 3 - Invalid Username', async ({ page }) => {

    await page.goto(URL);

    await page.locator('#user-name').fill('invalid_user');
    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]')).toBeVisible();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Username and password do not match');

    console.log('Negative Test 3 Passed: Invalid username rejected');

});


// Test Case 4: Invalid password
test('Negative Test 4 - Invalid Password', async ({ page }) => {

    await page.goto(URL);

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('wrong_password');

    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]')).toBeVisible();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Username and password do not match');

    console.log('Negative Test 4 Passed: Invalid password rejected');

});


// Test Case 5: Locked out user
test('Negative Test 5 - Locked Out User', async ({ page }) => {

    await page.goto(URL);

    await page.locator('#user-name').fill('locked_out_user');
    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]')).toBeVisible();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('locked out');

    console.log('Negative Test 5 Passed: Locked out user cannot login');

});


// Common function to login and reach checkout page
async function reachCheckout(page) {

    await page.goto(URL);

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    await expect(page).toHaveURL(/inventory.html/);

    // Add product to cart
    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    // Open shopping cart
    await page.locator('.shopping_cart_link').click();

    await expect(page).toHaveURL(/cart.html/);

    // Proceed to checkout
    await page.locator('#checkout').click();

    await expect(page).toHaveURL(/checkout-step-one.html/);

}


// Test Case 6: Checkout with all fields empty
test('Negative Test 6 - Empty Checkout Information', async ({ page }) => {

    await reachCheckout(page);

    // Click continue without entering any information
    await page.locator('#continue').click();

    await expect(page.locator('[data-test="error"]')).toBeVisible();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('First Name is required');

    console.log('Negative Test 6 Passed: Empty checkout information rejected');

});


// Test Case 7: Checkout with missing first name
test('Negative Test 7 - Missing First Name', async ({ page }) => {

    await reachCheckout(page);

    // Leave first name empty
    await page.locator('#first-name').fill('');

    await page.locator('#last-name').fill('Jain');

    await page.locator('#postal-code').fill('575001');

    await page.locator('#continue').click();

    await expect(page.locator('[data-test="error"]')).toBeVisible();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('First Name is required');

    console.log('Negative Test 7 Passed: Missing first name rejected');

});


