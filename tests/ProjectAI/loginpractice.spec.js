import { test, expect } from '@playwright/test';
import data from '../../testData/ProjectAi/loginpractice.json';
import { LoginPracticePage } from '../../PageObjectModel/ProjectAI/loginpractice.page.js';

test.describe('Login Practice tests', () => {
  data.forEach((testCase) => {
    test(`${testCase.testCaseId} - ${testCase.description}`, async ({ page }) => {
      const loginPage = new LoginPracticePage(page);

      await loginPage.login(testCase.username, testCase.password);

      if (testCase.expectedResult === 'success') {
        await expect(page).toHaveTitle(/Administrator - Home/);
      } else {
        await expect(page.locator(loginPage.loginForm)).toBeVisible();
        await expect(loginPage.isErrorMessageVisible()).resolves.toBe(true);
      }
    });
  });
});
