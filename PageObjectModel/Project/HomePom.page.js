class HomePOM {
    constructor(page) {
        this.calendar = page.getByText('Calendar')
        this.leads = page.getByText('Leads')
        this.organisation = page.locator("//a[text()='Organizations']").first()
        this.contact = page.getByText('Contacts')
        this.opportunities = page.getByText('Opportunities')
        this.product = page.getByText('Opportunities')
        this.email = page.getByText('Email')
        this.troubleticket = page.getByText('Trouble Tickets')
        this.more=page.getByText('More')
    }
    async clickonorganisation(){
        // await this.organisation.waitFor({state:'visible'})
        await this.organisation.click()
    }
}
export default HomePOM