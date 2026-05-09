import {test} from "@playwright/test"
import excel from "exceljs"
import path from "node:path"

test("script data",async ({page}) => {
    let book=new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../../testData/exceldata.xlsx"))
    let sheet=book.getWorksheet("Sheet7")

    if(!sheet){
        sheet=book.addWorksheet("Sheet7")
    }

    await page.goto("https://www.amazon.in/")
    await page.locator("//input[@id='twotabsearchtextbox']").fill("shoes")
    await page.locator('//div[@role="gridcell"]').first().waitFor()
    let alloption=await page.locator('//div[@role="gridcell"]').allTextContents()
    console.log(alloption);
    

    for (let option of alloption) {
        let i=alloption.indexOf(option)
        sheet.getRow(i+1).getCell(1).value=option
    }

    await book.xlsx.writeFile(path.join(__dirname,"../../testData/exceldata.xlsx"))
})