class OrganisationPOM{
    constructor(page){
       this.search=page.locator('//input[@name="search_text"]')
       this.in=page.locator('//div[@id="basicsearchcolumns_real"]/select[@id="bas_searchfield"]')
       this.search=page.locator('//input[@value=" Search Now "]').first()
       this.checkbox=page.locator('(//table//tr/td/input[@name="selected_id"])[position()<=5]')
       this.delete=page.getByText('del')
       this.createorg=page.getByTitle('Create Organization...')   
    }
    async createorganisation(){
        await this.createorg.click()
    }
}  
export default OrganisationPOM