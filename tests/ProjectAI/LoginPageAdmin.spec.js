import { test, expect } from "@playwright/test";
import data from "../../testData/Project/ProjectData.json";
import LoginPageAdminPOM from "../../PageObjectModel/Project/LoginPageAdminPOM.page";

test("vtiger admin login", async ({ page }) => {
    const loginPage = new LoginPageAdminPOM(page);

    await page.goto(data.url);
    await loginPage.login(data.username, data.password);

    await expect(page).toHaveTitle(/Administrator - Home/);
});
