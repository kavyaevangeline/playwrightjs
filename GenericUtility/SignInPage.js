export class SignInPage{
/**
     * @param {import('playwright').Page} page
     */
    constructor(page){
      this.page=page
      //login
      this.lEmail=page.getByPlaceholder('Username')
      this.lPwd=page.getByPlaceholder('Password')
      this.lgBtn=page.getByRole('button', { name: 'Login' })
    }
     async navigate(url){
        await this.page.goto(url)
    }
  
    async login(lUsername,lPassword){
      await this.lEmail.fill(lUsername)
      await this.lPwd.fill(lPassword)
      await this.lgBtn.click()
    }
}