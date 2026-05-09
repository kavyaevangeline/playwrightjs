import {BasePage} from '../ProjectAI/BasePage.page.js';

export class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.BASE_URL = 'http://localhost:8888/';
    this.usernameInput = 'input[name="user_name"]';
    this.passwordInput = 'input[name="user_password"]';
    this.loginButton = '#submitButton';
    this.loginForm = 'form[name="DetailView"]';
    this.errorMessage = 'text=/Invalid|Error|Failed|incorrect/i';
  }

  async navigateToLogin() {
    await this.goto(this.BASE_URL);
  }

  async enterUsername(username) {
    await this.fill(this.usernameInput, username);
  }

  async enterPassword(password) {
    await this.fill(this.passwordInput, password);
  }

  async clickLoginButton() {
    await this.click(this.loginButton);
  }

  async login(username, password) {
    await this.navigateToLogin();
    if (username) {
      await this.enterUsername(username);
    }
    if (password) {
      await this.enterPassword(password);
    }
    await this.clickLoginButton();
    await this.page.waitForTimeout(2000);
  }

  async isLoginFormVisible() {
    return await this.isVisible(this.loginForm);
  }

  async isErrorMessageVisible() {
    return await this.isVisible(this.errorMessage);
  }

  async isLoginSuccessful() {
    await this.waitForNavigation();
    const url = this.getCurrentUrl();
    return !url.includes('index.php?module=Users&action=Login');
  }

  async getErrorMessage() {
    return await this.getText(this.errorMessage);
  }

  async verifyLoginPageLoaded() {
    return await this.isVisible(this.loginForm);
  }
}