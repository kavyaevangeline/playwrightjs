import { test } from "../Fixtures/CustomFixture.spec"
import { expect } from "@playwright/test"
import data from "../../testData/Project/ProjectData.json"
import LoginPagePOM from "../../PageObjectModel/Project/LoginPagePOM.page"
import HomePOM from "../../PageObjectModel/Project/HomePom.page"
import CreateOrganisationPOM from "../../PageObjectModel/Project/CreateOrganisation.page"
import OrganisationPOM from "../../PageObjectModel/Project/OrganisationPOM.page"
import excel from "exceljs"
import path from "node:path"

test("create organisation", async ({ page }) => {
    
        let ran = Math.floor(Math.random() * 1000)
        // let login = new LoginPagePOM(page)
        let url = data.url
        let un = data.username
        let pwd = data.password

        let book = new excel.Workbook()
        await book.xlsx.readFile(path.join(__dirname, "../../testData/Project/ProjectData.xlsx"))
        let sheet = await book.getWorksheet("Organisation")
        let alldata = []

        for (let r = 2; r<= sheet.actualRowCount; r++) {
            let row = sheet.getRow(r)
            let industry = row.getCell(1).toString().trim()
            let type = row.getCell(2).toString().trim()

            alldata.push({ industry: industry, type: type })
        }

        await expect(page).toHaveTitle(/vtiger CRM/)

        for (let data of alldata) {

            let home = new HomePOM(page)
            await home.clickonorganisation()
            await page.waitForLoadState('networkidle')

            let org = new OrganisationPOM(page)
            await org.createorganisation()
            await page.waitForLoadState('networkidle')

            let createorg = new CreateOrganisationPOM(page)
            await createorg.orgname.fill(`tekypyramid_${ran}`)
            await createorg.industry.selectOption({ value: data.industry })
            await createorg.type.selectOption({ value: data.type })
            await createorg.save.first().click()
            await page.waitForLoadState('networkidle')
            await expect(page).toHaveTitle(/Organizations.*vtiger CRM/)
        }
})
