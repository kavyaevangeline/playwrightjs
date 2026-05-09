export class BasePage {
  constructor(page) {
    this.page = page;
  }

  async goto(url) {
    await this.page.goto(url);
    await this.page.waitForLoadState('networkidle');
  }

  async click(selector) {
    await this.page.click(selector);
  }

  async fill(selector, text) {
    await this.page.locator(selector).fill(text);
  }

  async getText(selector) {
    return await this.page.locator(selector).textContent();
  }

  async isVisible(selector) {
    return await this.page.locator(selector).isVisible({ timeout: 5000 }).catch(() => false);
  }

  async waitForNavigation() {
    await this.page.waitForNavigation({ waitUntil: 'networkidle' }).catch(() => {});
  }

  async waitForElement(selector, timeout = 5000) {
    await this.page.locator(selector).waitFor({ state: 'visible', timeout }).catch(() => {});
  }

  async getPageTitle() {
    return await this.page.title();
  }

  async getCurrentUrl() {
    return this.page.url();
  }

  async takeScreenshot(filename) {
    await this.page.screenshot({ path: `./screenshots/${filename}.png` });
  }
}
export default BasePage