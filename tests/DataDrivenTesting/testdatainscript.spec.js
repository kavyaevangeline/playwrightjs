import {expect, test} from "@playwright/test"
import excel from "exceljs"
import path from "node:path"

test("automate",async ({page}) => {
    let book=new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../../testData/exceldata.xlsx"))
    let sheet= await book.getWorksheet('Sheet5')
    let alldata=[]

    for(let r=1;r<=sheet.actualRowCount;r++){
        let row=sheet.getRow(r)
        let url=row.getCell(1).toString()
        let un=row.getCell(2).toString()
        let pwd=row.getCell(3).toString()
        alldata.push({url:url,un:un,pwd:pwd})
    }
    console.log(alldata);
    
    for (let data of alldata) {
        await page.goto(data.url)
        await page.getByRole("link",{name:"CRM"}).click()
        let p2=page.waitForEvent('popup')
        await page.getByRole("link",{name:'V-Tiger'}).click()
        let page2=await p2
        await page2.locator('//input[@name="user_name"]').fill(data.un)
         await expect( await page2.locator('//input[@name="user_name"]')).toHaveValue(data.un)
        await page2.locator('//input[@name="user_password"]').fill(data.pwd)
        await expect( await page2.locator('//input[@name="user_password"]')).toHaveValue(data.pwd)
 
         await page2.locator("#submitButton").click()
       let title= await page2.title()
        // let page3= await p3
        if(title.includes("Home"))
            {
            await page2.locator('//img[@src="themes/softed/images/user.PNG"]').hover({timeout:3000})
            await page2.getByText('Sign Out').click()
            }
        else{
             await page2.close()
        }
     
       
       

    }
})