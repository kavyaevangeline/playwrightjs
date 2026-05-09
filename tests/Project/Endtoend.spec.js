import { test, expect } from '@playwright/test';

test.describe('Vtiger CRM - Login and Create Organization', () => {
  const BASE_URL = 'http://localhost:8888/';
  const USERNAME = 'admin';
  const PASSWORD = 'password';
  const ORG_NAME = 'ravichandran';

  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');
  });

  test('TC001: Login to Vtiger CRM', async ({ page }) => {
    // Enter username
    await page.locator('input[name="user_name"]').fill(USERNAME);
    
    // Enter password
    await page.locator('input[name="user_password"]').fill(PASSWORD);
    
    // Click login button
    await page.locator('#submitButton').click();
    
    // Wait for dashboard to load
    await page.waitForNavigation({ waitUntil: 'networkidle' });
    
    // Verify successful login by checking URL or dashboard elements
    expect(page.url()).not.toContain('index.php?module=Users&action=Login');
  });

  test('TC002: Login and Create Organization - ravichandran', async ({ page }) => {
    // Step 1: Login
    await page.locator('input[name="user_name"]').fill(USERNAME);
    await page.locator('input[name="user_password"]').fill(PASSWORD);
    await page.locator('#submitButton').click();
    await page.waitForNavigation({ waitUntil: 'networkidle' });
    
    // Step 2: Navigate to Settings
    await page.click('text=Settings');
    await page.waitForLoadState('networkidle');
    
    // Step 3: Click on Organization
    await page.click('text=Organization');
    await page.waitForLoadState('networkidle');
    
    // Step 4: Fill organization name
    await page.locator('input[name="organizationname"]').fill(ORG_NAME);
    
    // Step 5: Save organization
    await page.click('button:has-text("Save")');
    await page.waitForNavigation({ waitUntil: 'networkidle' });
    
    // Step 6: Verify organization created
    const successMsg = page.locator('text=/Organization|created|saved/i');
    await expect(successMsg).toBeVisible({ timeout: 5000 });
  });

  test('TC003: Verify Organization Details', async ({ page }) => {
    // Login
    await page.locator('input[name="user_name"]').fill(USERNAME);
    await page.locator('input[name="user_password"]').fill(PASSWORD);
    await page.locator('#submitButton').click();
    await page.waitForNavigation({ waitUntil: 'networkidle' });
    
    // Navigate to Settings > Organization
    await page.click('text=Settings');
    await page.waitForLoadState('networkidle');
    
    await page.click('text=Organization');
    await page.waitForLoadState('networkidle');
    
    // Verify organization name is displayed
    const orgNameField = page.locator('input[name="organizationname"]');
    await expect(orgNameField).toHaveValue(ORG_NAME);
  });

  test('TC004: Login with Invalid Credentials', async ({ page }) => {
    await page.locator('input[name="user_name"]').fill('invaliduser');
    await page.locator('input[name="user_password"]').fill('wrongpass');
    await page.locator('#submitButton').click();
    
    // Wait and check for error
    await page.waitForTimeout(2000);
    const loginForm = page.locator('form[name="DetailView"]');
    await expect(loginForm).toBeVisible();
  });

  test('TC005: Logout from Application', async ({ page }) => {
    // Login
    await page.locator('input[name="user_name"]').fill(USERNAME);
    await page.locator('input[name="user_password"]').fill(PASSWORD);
    await page.locator('#submitButton').click();
    await page.waitForNavigation({ waitUntil: 'networkidle' });
    
    // Click logout
    await page.click('text=Logout');
    await page.waitForNavigation({ waitUntil: 'networkidle' });
    
    // Verify back at login page
    const loginForm = page.locator('form[name="DetailView"]');
    await expect(loginForm).toBeVisible();
  });
});