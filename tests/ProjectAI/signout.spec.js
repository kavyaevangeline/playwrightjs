import { test, expect } from "@playwright/test";
import { LoginPage } from "../../PageObjectModel/ProjectAI/LoginPage.page.js";
import { SignOutPOM } from "../../PageObjectModel/ProjectAI/SignOutPOM.page.js";

test("vtiger sign out test", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const signOutPage = new SignOutPOM(page);

    // Login with valid credentials
    await loginPage.login("admin", "admin");

    // Verify login success
    await expect(page).toHaveTitle(/Administrator - Home/);

    // Sign out
    await signOutPage.signOut();

    // Verify back to login page
    await expect(page.locator(loginPage.loginForm)).toBeVisible();
});