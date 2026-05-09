import { BasePage } from './BasePage.page.js';

export class SignOutPOM extends BasePage {
  constructor(page) {
    super(page);
    this.userImage = 'img[src="themes/softed/images/user.PNG"]';
    this.signOutLink = 'text=Sign Out';
  }

  async signOut() {
    await this.page.locator(this.userImage).hover();
    await this.page.locator(this.signOutLink).click();
  }
}