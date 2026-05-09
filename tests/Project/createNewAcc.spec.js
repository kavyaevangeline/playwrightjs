import {test, expect} from '@playwright/test'
import {SignInPage} from '../../GenericUtility/SignInPage.js'
import testData from '../../testData/Project/loginCredentials.json'
import sideBarPage from '../../GenericUtility/sideBarPage.js'

test('login', async({page})=>{
    let spage=new SignInPage(page)
    await spage.navigate(testData.url)
    await spage.login(testData.lUsername,testData.lPassword)
})

test.only('login with invalid credentials', async({page})=>{
    let spage=new SignInPage(page)
    await spage.navigate(testData.url)  
    await spage.login('admin','adm')
    await expect(page.getByText('Invalid credentials')).toBeVisible()
})

test('add employee', async({page})=>{
    let spage=new SignInPage(page)
    await spage.navigate(testData.url)
    await spage.login(testData.lUsername,testData.lPassword)
    let sidePage=new sideBarPage(page)
    await sidePage.creatingEmp('ram','kt','utr')
    
})

test('add adn verify', async({page})=>{
     let spage=new SignInPage(page)
    await spage.navigate(testData.url)
    await spage.login(testData.lUsername,testData.lPassword)
    const firstName = `HRFlow${Date.now()}`
    let sidePage=new sideBarPage(page)
    await sidePage.creatingEmp(firstName,'kt','utr')
    await page.waitForTimeout(2000)
    await expect(page.getByText('Personal Details')).toBeVisible()
})

test('Directory search by employee name', async ({ page }) => {
    await loginAsAdmin(page)
    const directory = new DirectoryPage(page)
    await directory.navigate()
    await directory.searchEmployee('Admin')
    await expect(directory.firstCard).toBeVisible()
})
test('Dashboard widgets load correctly', async ({ page }) => {
    await loginAsAdmin(page)
    await expect(page.locator('.orangehrm-dashboard-widget').first()).toBeVisible()
    const count = await page.locator('.orangehrm-dashboard-widget').count()
    console.log(`Dashboard widgets found: ${count}`)
    expect(count).toBeGreaterThan(0)
})

test('Search system user in Admin module', async ({ page }) => {
    await loginAsAdmin(page)
    const adminPage = new AdminPage(page)
    await adminPage.navigate()
    await adminPage.searchUser('Admin')
    await expect(adminPage.tableBody).toBeVisible()
    await expect(adminPage.firstRow).toBeVisible()
})

test('Full HR flow ', async ({ page }) => {

    // Add employee
    await loginAsAdmin(page)
 
    // Add employee via PIM
    const pim = new PIMPage(page)
    const empName = `HRFlow${Date.now()}`
    await pim.addEmployee(empName, 'Test')
    console.log(`Employee ${empName} created`)
 
    // Check Leave module
    const leave = new LeavePage(page)
    await leave.navigateToLeaveList()
    await expect(leave.leaveTable).toBeVisible()
    console.log('Leave module loaded')
 
    // Logout
    const header = new HeaderPage(page)
    await header.logout()
    await expect(page).toHaveURL(/login/)
    await expect(page.getByPlaceholder('Username')).toBeVisible()
    console.log('Logged out successfully')
})
test(' Filter employees by job title', async ({ page }) => {
    await loginAsAdmin(page)
    const pim = new PIMPage(page)
    await pim.filterByJobTitle()
    await expect(pim.tableBody).toBeVisible()
    const count = await pim.getEmployeeRowCount()
    console.log(`Filtered employee count: ${count}`)
})

test('Recruitment module integrates with PIM data', async ({ page }) => {
    await loginAsAdmin(page)
    const recruitment = new RecruitmentPage(page)
    await recruitment.navigate()
    await recruitment.clickAdd()
    await expect(recruitment.hintsInput).toBeVisible()
})

async function selectDate(page, targetMonth, targetYear, targetDate) {
    while (true) {
        const currentMonth = await page.locator('.oxd-calendar-selector-month p').textContent()
        const currentYear = await page.locator('.oxd-calendar-selector-year p').textContent()

        console.log(`Current: ${currentMonth.trim()} ${currentYear.trim()}`)

        if (currentMonth.trim() === targetMonth && currentYear.trim() === String(targetYear)) {
            await page.locator(`.oxd-calendar-date:has-text("${targetDate}")`).first().click()
            console.log(`Selected ${targetDate} ${targetMonth} ${targetYear}`)
            break
        } else {
            await page.locator('button.oxd-icon-button').last().click()
            await page.waitForTimeout(500)
        }
    }
}

test('applyleave',async({page})=>{
    await loginAsAdmin(page)
    const leave = new LeavePage(page)
    await leave.navigateToApplyLeave()
    await leave.selectLeaveType('CAN - Bereavement')
    await leave.selectFromDate()
    await leave.selectCalendarDate(page, 'May', 2026, '5')
    const header = new HeaderPage(page)
    await header.logout()
    await expect(page).toHaveURL(/login/)
    await expect(page.getByPlaceholder('Username')).toBeVisible()
    console.log('Logged out successfully')
})