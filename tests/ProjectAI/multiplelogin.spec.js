import { test, expect } from "@playwright/test";
import data from "../../testData/ProjectAI/multipleData.json";
import { LoginPage } from "../../PageObjectModel/ProjectAI/LoginPage.page";

test.describe("vtiger login with multiple data sets", () => {
    data.forEach((testCase) => {
        test(`login test ${testCase.testCaseId} - ${testCase.username}/${testCase.password}`, async ({ page }) => {
            const loginPage = new LoginPage(page);
            
            await loginPage.login(testCase.username, testCase.password);

            if (testCase.expectedResult === "success") {
                await expect(page).toHaveTitle(/Administrator - Home/);
            } else {
                // For failure, check if still on login page
                await expect(loginPage.loginForm).toBeVisible();
            }
        });
    });
});