class CreateOrganisationPOM{
    constructor(page){
        this.orgname=page.locator('//input[@name="accountname"]')
        this.industry=page.locator('[name="industry"]')
        this.type=page.locator('[name="accounttype"]')
        this.save=page.getByTitle('Save [Alt+S]')
    }
    // async creatingorganisation(){
    //     await this.orgname.fill(orgname)
    //     await this.industry
    //     await this.type
    //     await this.save.click()
    // }
}
export default CreateOrganisationPOM