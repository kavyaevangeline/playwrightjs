import { BasePage } from './BasePage.page.js';

export class DashboardPage extends BasePage {
  constructor(page) {
    super(page);
    this.settingsLink = 'text=Settings';
    this.logoutLink = 'text=Logout';
    this.dashboardHeader = 'body';
    this.userMenu = '[role="navigation"]';
  }

  async clickSettings() {
    await this.click(this.settingsLink);
    await this.waitForNavigation();
  }

  async clickLogout() {
    await this.click(this.logoutLink);
    await this.waitForNavigation();
  }

  async isDashboardVisible() {
    return await this.isVisible(this.dashboardHeader);
  }

  async verifyDashboardLoaded() {
    const url = this.getCurrentUrl();
    return !url.includes('index.php?module=Users&action=Login');
  }

  async navigateToSettings() {
    await this.clickSettings();
  }

  async logout() {
    await this.clickLogout();
  }
}
export default DashboardPage