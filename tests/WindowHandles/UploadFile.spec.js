import {test} from "@playwright/test"
import path from "node:path"
test("upload single file",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("#singleFileInput").setInputFiles("C:/Users/hp/OneDrive/Desktop/playwright/UploadFiles/resume.txt")
    await page.getByRole("button",{name:'Upload Single File'}).click()
    await page.waitForTimeout(3000)

})

test("upload multiple file",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/hp/OneDrive/Desktop/playwright/UploadFiles/resum.xlsx","C:/Users/hp/OneDrive/Desktop/playwright/UploadFiles/resume.txt"])
    await page.getByRole("button",{name:'Upload Multiple Files'}).click()
    await page.waitForTimeout(3000)

})

test("directory",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    console.log(__dirname);
    await page.locator("#singleFileInput").setInputFiles(path.join(__dirname,"../../UploadFiles/resum.xlsx"))
    await page.locator("#singleFileInput").setInputFiles("C:/Users/hp/OneDrive/Desktop/playwright/UploadFiles/resume.txt")
    await page.getByRole("button",{name:'Upload Single File'}).click()
    await page.waitForTimeout(3000)
    

})

test("upload from system file",async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/")
     await page.locator("#singleFileInput").setInputFiles("C:/Users/hp/OneDrive/Desktop/playwright files upload/playwright upoload.txt")
    await page.getByRole("button",{name:'Upload Single File'}).click()
    await page.waitForTimeout(3000)
})

test("upload multiple file from system",async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/")
     await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/hp/OneDrive/Desktop/playwright files upload/playwright upoload.txt","C:/Users/hp/OneDrive/Desktop/playwright files upload/playwright upload file.xlsx"])
    await page.getByRole("button",{name:'Upload Multiple Files'}).click()
    await page.waitForTimeout(3000)
})

//remove the files which is attached
test.only("remove attached file",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("#singleFileInput").setInputFiles("C:/Users/hp/OneDrive/Desktop/playwright/UploadFiles/resume.txt")
    await page.locator("#singleFileInput").setInputFiles([])
    await page.getByRole("button",{name:'Upload Single File'}).click()
    await page.waitForTimeout(3000)

    await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/hp/OneDrive/Desktop/playwright files upload/playwright upoload.txt","C:/Users/hp/OneDrive/Desktop/playwright files upload/playwright upload file.xlsx"])
    await page.locator("#multipleFilesInput").setInputFiles([])
    await page.getByRole("button",{name:'Upload Multiple Files'}).click()
    await page.waitForTimeout(3000)

})