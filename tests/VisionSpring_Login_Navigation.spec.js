// VisionSpring Login and Navigation Flow
// Author: Copilot CLI

const { test, expect } = require('@playwright/test');

const EMAIL = 'mammoth2@visionspring.org';
const PASSWORD = process.env.PASSWORD || 'Bat69423'; // Use env variable for security

// Helper to log step results
async function logStep(page, step, fn) {
  try {
    await fn();
    console.log(`PASS: ${step}`);
  } catch (e) {
    await page.screenshot({ path: `screenshots/${step.replace(/[^a-zA-Z0-9]/g, '_')}_fail.png` });
    console.error(`FAIL: ${step}`);
    throw e;
  }
}

test.describe('VisionSpring Login and Navigation Flow', () => {
  test('should login and navigate successfully', async ({ page }) => {
    // 1. Navigate to the URL and wait for page load
    await logStep(page, 'Navigate to VisionSpring', async () => {
      await page.goto('https://dealphacloud.visionspring.org/manage-camps.php', { waitUntil: 'domcontentloaded' });
      await expect(page).toHaveURL(/manage-camps\.php/);
      await expect(page.locator('text=VisionSpring')).toBeVisible({ timeout: 10000 });
    });

    // 2. Click on "Sign in with Office 365"
    await logStep(page, 'Click Sign in with Office 365', async () => {
      const officeBtn = page.getByRole('button', { name: /sign in with office 365/i });
      await officeBtn.waitFor({ state: 'visible', timeout: 10000 });
      await officeBtn.click();
      await page.waitForNavigation({ url: /login\.microsoftonline\.com/, timeout: 15000 });
      await expect(page).toHaveURL(/login\.microsoftonline\.com/);
    });

    // 3. Enter email and click Next
    await logStep(page, 'Enter email and click Next', async () => {
      const emailField = page.locator('input[type="email"]');
      await emailField.waitFor({ state: 'visible', timeout: 10000 });
      await emailField.fill(EMAIL);
      await page.getByRole('button', { name: /next/i }).click();
      await page.waitForSelector('input[type="password"]', { timeout: 15000 });
      await expect(page.locator('input[type="password"]')).toBeVisible();
    });

    // 4. Enter password and sign in
    await logStep(page, 'Enter password and sign in', async () => {
      const passwordField = page.locator('input[type="password"]');
      await passwordField.waitFor({ state: 'visible', timeout: 10000 });
      await passwordField.fill(PASSWORD);
      await page.getByRole('button', { name: /sign in/i }).click();
      // Handle possible redirects/popups
      await page.waitForNavigation({ timeout: 20000 });
    });

    // 5. Validate "Choose Country you want to access" page
    await logStep(page, 'Validate Choose Country page', async () => {
      await expect(page.getByText('Choose country you want to access', { exact: false })).toBeVisible({ timeout: 15000 });
    });

    // 6. Select country India and confirm
    await logStep(page, 'Select country India', async () => {
      const indiaOption = page.getByRole('option', { name: /india/i });
      await indiaOption.waitFor({ state: 'visible', timeout: 10000 });
      await indiaOption.click();
      const confirmBtn = page.getByRole('button', { name: /confirm/i });
      await confirmBtn.waitFor({ state: 'visible', timeout: 10000 });
      await confirmBtn.click();
      await page.waitForNavigation({ timeout: 15000 });
      await expect(page).toHaveURL(/camp-cluster/);
    });

    // 7. Click DigitEYES Settings in sidebar
    await logStep(page, 'Click DigitEYES Settings', async () => {
      const sidebar = page.getByRole('navigation');
      await sidebar.waitFor({ state: 'visible', timeout: 10000 });
      const digitEyes = sidebar.getByText('DigitEYES Settings', { exact: false });
      await digitEyes.waitFor({ state: 'visible', timeout: 10000 });
      await digitEyes.click();
      await expect(page.getByText('DigitEYES Settings')).toBeVisible();
      // Validate submenu/options
      await expect(page.getByRole('menu')).toBeVisible({ timeout: 10000 });
    });

    console.log('Test completed: All steps passed.');
  });
});