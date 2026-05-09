import { test, expect } from "@playwright/test";
import data from "../../testData/Project/MultipleProjectdata.json";
import LoginPageAdminPOM from "../../PageObjectModel/Project/LoginPageAdminPOM.page";

test.describe("vtiger login with multiple data sets", () => {
    data.forEach((credentials, index) => {
        test(`login test ${index + 1} - username: ${credentials.username}, password: ${credentials.password}`, async ({ page }) => {
            const loginPage = new LoginPageAdminPOM(page);

            await page.goto(credentials.url);
            await loginPage.login(credentials.username, credentials.password);

            // Check if login is successful (valid credentials: admin/admin)
            if (credentials.username === "admin" && credentials.password === "admin") {
                await expect(page).toHaveTitle(/Administrator - Home/);
            } else {
                // For invalid credentials, expect to stay on login page or see error
                await expect(page).toHaveTitle(/vtiger CRM/); // Adjust based on actual login page title
            }
        });
    });
});