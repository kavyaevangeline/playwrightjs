import { BasePage } from './BasePage.page.js';

export class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.calendarLink = 'text=Calendar';
    this.leadsLink = 'text=Leads';
    this.organizationsLink = 'text=Organizations';
    this.contactsLink = 'text=Contacts';
    this.opportunitiesLink = 'text=Opportunities';
    this.documentsLink = 'text=Documents';
    this.productsLink = 'text=Products';
    this.emailLink = 'text=Email';
  }

  async clickCalendar() {
    await this.click(this.calendarLink);
  }

  async clickLeads() {
    await this.click(this.leadsLink);
  }

  async clickOrganizations() {
    await this.click(this.organizationsLink);
  }

  async clickContacts() {
    await this.click(this.contactsLink);
  }

  async clickOpportunities() {
    await this.click(this.opportunitiesLink);
  }

  async clickDocuments() {
    await this.click(this.documentsLink);
  }

  async clickProducts() {
    await this.click(this.productsLink);
  }

  async clickEmail() {
    await this.click(this.emailLink);
  }
}
