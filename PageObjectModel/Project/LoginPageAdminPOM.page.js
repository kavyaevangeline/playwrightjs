class LoginPageAdminPOM {
    constructor(page) {
        this.username = page.locator('//input[@name="user_name"]');
        this.password = page.locator('//input[@name="user_password"]');
        this.submit = page.locator('input#submitButton');
    }

    async login(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.submit.click();
    }
}

export default LoginPageAdminPOM;
