import { BasePage } from './BasePage.page.js';

export class OrganizationPage extends BasePage {
  constructor(page) {
    super(page);
    this.organizationLink = 'text=Organization';
    this.organizationNameInput = 'input[name="organizationname"]';
    this.saveButton = 'button:has-text("Save")';
    this.successMessage = 'text=/Organization|created|saved/i';
  }

  async clickOrganization() {
    await this.click(this.organizationLink);
    await this.waitForNavigation();
  }

  async enterOrganizationName(orgName) {
    await this.fill(this.organizationNameInput, orgName);
  }

  async clickSaveButton() {
    await this.click(this.saveButton);
  }

  async saveOrganization(orgName) {
    await this.clickOrganization();
    await this.enterOrganizationName(orgName);
    await this.clickSaveButton();
    await this.waitForNavigation();
  }

  async verifyOrganizationCreated() {
    return await this.isVisible(this.successMessage);
  }

  async getOrganizationName() {
    return await this.page.locator(this.organizationNameInput).inputValue();
  }

  async verifyOrganizationName(expectedName) {
    const actualName = await this.getOrganizationName();
    return actualName === expectedName;
  }
}
export default OrganizationPage