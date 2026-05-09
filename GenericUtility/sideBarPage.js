export class sideBarPage{
/**
     * @param {import('playwright').Page} page
     */
    constructor(page){
      this.page=page
      this.pim=page.getByText('PIM')
      this.admin=page.getByText('Admin')
      this.dashboard=page.getByText('Dashboard')
      this.rec=page.getByText('Recruitment')
      this.addEmp=page.getByText('Add Employee')
      this.firstName=page.getByPlaceholder('First Name')
      this.middleName=page.getByPlaceholder('Middle Name')
      this.lastName=page.getByPlaceholder('Last Name')
      this.saveBtn=page.getByText('Save')
      this.logoBtn=page.locator('span[class="oxd-userdropdown-tab"]')
      this.lgoutBtn=page.getByText('Logout')

    }
    async creatingEmp(fName,mName,lName){
        await this.pim.click()
        await this.addEmp.click()
        await this.firstName.fill(fName)
        await this.middleName.fill(mName)
        await this.lastName.fill(lName)
        await this.saveBtn.click()
    }
}