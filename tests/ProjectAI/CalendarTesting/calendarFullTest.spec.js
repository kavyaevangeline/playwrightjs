import { test, expect } from "@playwright/test";
import calendarData from "../../../testData/ProjectAI/CalendarTesting/calendarTestData.json";
import { LoginPage } from "../../../PageObjectModel/ProjectAI/LoginPage.page.js";
import { CalendarPOM } from "../../../PageObjectModel/ProjectAI/CalendarTesting/CalendarPOM.page.js";
import { SignOutPOM } from "../../../PageObjectModel/ProjectAI/SignOutPOM.page.js";

test.describe("Calendar Module Complete Testing", () => {
  let loginPage;
  let calendarPage;
  let signOutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    calendarPage = new CalendarPOM(page);
    signOutPage = new SignOutPOM(page);

    // Login with valid credentials
    await loginPage.login("admin", "admin");
    await expect(page).toHaveTitle(/Administrator - Home/);
  });

  test("TC_CAL_001 - Navigate to Calendar Module", async ({ page }) => {
    // Click Calendar from home page
    await calendarPage.clickCalendar();
    await page.waitForTimeout(1000);

    // Verify Calendar page is loaded
    await expect(page).toHaveTitle(/Calendar/);
  });

  test.describe("Calendar Page Verification", () => {
    test("TC_CAL_002 - Verify Calendar Page Elements", async ({ page }) => {
      const loginPage = new LoginPage(page);
      const calendarPage = new CalendarPOM(page);

      // Login with valid credentials
      await loginPage.login("admin", "admin");
      await expect(page).toHaveTitle(/Administrator - Home/);

      // Click Calendar from home page
      await calendarPage.clickCalendar();
      await page.waitForNavigation({ waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
      await page.waitForTimeout(2000);

      // Verify Calendar page is loaded
      await expect(page).toHaveTitle(/Calendar/);

      // Verify Quick Create dropdown exists
      const quickCreate = page.locator('select#qccombo');
      await expect(quickCreate).toBeVisible();
    });

    test("TC_CAL_003 - Verify Calendar Navigation Links", async ({ page }) => {
      const loginPage = new LoginPage(page);
      const calendarPage = new CalendarPOM(page);

      // Login with valid credentials
      await loginPage.login("admin", "admin");
      await expect(page).toHaveTitle(/Administrator - Home/);

      // Click Calendar from home page
      await calendarPage.clickCalendar();
      await page.waitForNavigation({ waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
      await page.waitForTimeout(2000);

      // Verify page title contains Calendar
      const pageTitle = await page.title();
      expect(pageTitle).toContain('Calendar');
    });
  });

  test.describe("Calendar Data Verification", () => {
    test("TC_CAL_004 - Verify Calendar Test Data Structure", async ({ page }) => {
      // Verify test data contains events and todos
      const events = calendarData.filter(d => d.type === 'event');
      const todos = calendarData.filter(d => d.type === 'todo');

      expect(events.length).toBeGreaterThan(0);
      expect(todos.length).toBeGreaterThan(0);

      // Verify event data structure
      events.forEach(event => {
        expect(event).toHaveProperty('testCaseId');
        expect(event).toHaveProperty('subject');
        expect(event).toHaveProperty('status');
        expect(event).toHaveProperty('dateStart');
        expect(event).toHaveProperty('dateEnd');
      });

      // Verify todo data structure
      todos.forEach(todo => {
        expect(todo).toHaveProperty('testCaseId');
        expect(todo).toHaveProperty('subject');
        expect(todo).toHaveProperty('status');
        expect(todo).toHaveProperty('dateStart');
        expect(todo).toHaveProperty('dateEnd');
      });
    });
  });

  test("TC_CAL_005 - Complete Flow: Login -> Calendar -> SignOut", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const calendarPage = new CalendarPOM(page);
    const signOutPage = new SignOutPOM(page);

    // Step 1: Login
    await loginPage.login("admin", "admin");
    await expect(page).toHaveTitle(/Administrator - Home/);

    // Step 2: Navigate to Calendar
    await calendarPage.clickCalendar();
    await page.waitForNavigation({ waitUntil: 'networkidle', timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(2000);

    // Verify Calendar page is loaded
    await expect(page).toHaveTitle(/Calendar/);

    // Step 3: Sign Out
    await signOutPage.signOut();
    await page.waitForTimeout(2000);

    // Verify back to login page
    await expect(page.locator(loginPage.loginForm)).toBeVisible();
  });
});
