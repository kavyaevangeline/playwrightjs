import { BasePage } from './BasePage.page.js';

export class CalendarPOM extends BasePage {
  constructor(page) {
    super(page);
    // Navigation links
    this.calendarLink = 'a:has-text("Calendar")';
    this.leadsLink = 'a:has-text("Leads")';
    this.organizationsLink = 'a:has-text("Organizations")';
    this.contactsLink = 'a:has-text("Contacts")';
    this.opportunitiesLink = 'a:has-text("Opportunities")';
    this.documentsLink = 'a:has-text("Documents")';
    this.productsLink = 'a:has-text("Products")';
    this.emailLink = 'a:has-text("Email")';

    // Export/Import
    this.exportButton = 'input[value="Export"]';
    this.importButton = 'input[value="Import"]';
    this.iCalRadio = 'input[name="exportCalendar"][value="iCal"]';
    this.icsFilename = '#ics_filename';
    this.icsFile = '#ics_file';

    // Event/Task Creation
    this.addEventLink = '#addevent';
    this.addTodoLink = '#addtodo';
    this.eventStatusDropdown = '#eventstatus';
    this.taskStatusDropdown = '#taskstatus';

    // Date fields
    this.dateStartField = '#jscal_field_date_start';
    this.dueDate = '#jscal_field_due_date';
    this.followupDate = '#jscal_field_followup_date';
    this.taskDateStart = '#task_date_start';
    this.taskDueDate = '#task_due_date';

    // Event form
    this.eventSubject = 'input[name="subject"]';
    this.eventDescription = 'textarea[name="description"]';
    this.eventStartTime = 'input[name="time_start"]';
    this.eventEndTime = 'input[name="time_end"]';

    // Task form
    this.taskSubject = 'input[name="taskname"]';
    this.taskDescription = 'textarea[name="description"]';

    // Save buttons
    this.eventSaveButton = 'input[name="eventsave"]';
    this.taskSaveButton = 'input[value="Save"]';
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

  async clickAddEvent() {
    await this.click(this.addEventLink);
  }

  async clickAddTodo() {
    await this.click(this.addTodoLink);
  }

  async selectEventStatus(status) {
    await this.page.selectOption(this.eventStatusDropdown, status);
  }

  async selectTaskStatus(status) {
    await this.page.selectOption(this.taskStatusDropdown, status);
  }

  async fillEventSubject(subject) {
    await this.fill(this.eventSubject, subject);
  }

  async fillEventDescription(description) {
    await this.fill(this.eventDescription, description);
  }

  async fillTaskSubject(subject) {
    await this.fill(this.taskSubject, subject);
  }

  async fillTaskDescription(description) {
    await this.fill(this.taskDescription, description);
  }

  async setDateStart(date) {
    await this.fill(this.dateStartField, date);
  }

  async setDueDate(date) {
    await this.fill(this.dueDate, date);
  }

  async setFollowupDate(date) {
    await this.fill(this.followupDate, date);
  }

  async setTaskDateStart(date) {
    await this.fill(this.taskDateStart, date);
  }

  async setTaskDueDate(date) {
    await this.fill(this.taskDueDate, date);
  }

  async saveEvent() {
    await this.click(this.eventSaveButton);
  }

  async saveTask() {
    await this.click(this.taskSaveButton);
  }

  async exportCalendar(filename) {
    await this.page.click(this.iCalRadio);
    await this.fill(this.icsFilename, filename);
    await this.click(this.exportButton);
  }

  async importCalendar(filePath) {
    await this.page.locator(this.icsFile).setInputFiles(filePath);
    await this.click(this.importButton);
  }
}
