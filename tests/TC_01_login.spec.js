// TC_01: To Verify that a registered user is able to successfully log in using valid email address and valid password
// Author: Copilot CLI

const { test, expect } = require('@playwright/test');

test.describe('TC_01: Registered user login', () => {
  test('should allow login with valid credentials', async ({ page }) => {
    // 1. Navigate to the site
    await page.goto('https://dealphacloud.visionspring.org/manage-camps.php');
    // Assert application loaded (e.g., check for logo or heading)
    await expect(page).toHaveURL(/manage-camps\.php/);
    
    // 2. Enter valid Email address
    await page.getByPlaceholder('Email').fill('mammoth2@visionspring.org');
    await expect(page.getByPlaceholder('Email')).toHaveValue('mammoth2@visionspring.org');

    // 3. Click on SIGN in button (to go to password screen)
    await page.getByRole('button', { name: /sign in/i }).click();
    // Assert password field is visible
    await expect(page.getByPlaceholder('Password')).toBeVisible();

    // 4. Enter valid Password
    await page.getByPlaceholder('Password').fill('Bat69423');
    // Password field should not display the value (type=password)
    const passwordInput = await page.getByPlaceholder('Password');
    expect(await passwordInput.getAttribute('type')).toBe('password');

    // 5. Click on SIGN in button (to log in)
    await page.getByRole('button', { name: /sign in/i }).click();
    // Wait for consent dialog/button
    await expect(page.getByRole('button', { name: /yes/i })).toBeVisible();

    // 6. Click on Yes button (consent)
    await page.getByRole('button', { name: /yes/i }).click();
    // Wait for next SIGN IN button
    await expect(page.getByRole('button', { name: /^sign in$/i })).toBeVisible();

    // 7. Click on SIGN IN button (dashboard)
    await page.getByRole('button', { name: /^sign in$/i }).click();
    // Assert redirected to dashboard/index page
    await expect(page).toHaveURL(/index\.php/);

    // 8. Assert user sees "Choose country you want to access" under manage camp page
    await expect(page.getByText('Choose country you want to access', { exact: false })).toBeVisible();
  });
});