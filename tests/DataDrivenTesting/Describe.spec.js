import {test} from "@playwright/test"
import fs from "fs"

let datafile=fs.readFileSync("C:/Users/hp/OneDrive/Desktop/playwright/testData/multipledata.json")
let data=JSON.parse(datafile)

test.describe("grouping test",async (params) => {
        let url=data.url
        let username=data.username
        let password=data.password

        test("first group",async ({page}) => {
             await page.goto(url)
    await page.locator("input#username").fill(username)
    await page.locator("input#password").fill(password)
    await page.getByRole("button",{name:"Submit"}).click()
    await page.waitForTimeout(3000)
    let title=await page.title()
    // console.log(title);

    if(title=="Logged In Successfully | Practice Test Automation"){
        console.log("valid credential");
        
    }else{
        console.log("invalid creadential");
        
    }
        })

        test("second group",async ({page}) => {
             await page.goto(url)
    await page.locator("input#username").fill(username)
    await page.locator("input#password").fill(password)
    await page.getByRole("button",{name:"Submit"}).click()
    await page.waitForTimeout(3000)
    let title=await page.title()
    // console.log(title);

    if(title=="Logged In Successfully | Practice Test Automation"){
        console.log("valid credential");
        
    }else{
        console.log("invalid creadential");
        
    }
        })

        test("third group",async ({page}) => {
             await page.goto(url)
    await page.locator("input#username").fill(username)
    await page.locator("input#password").fill(password)
    await page.getByRole("button",{name:"Submit"}).click()
    await page.waitForTimeout(3000)
    let title=await page.title()
    // console.log(title);

    if(title=="Logged In Successfully | Practice Test Automation"){
        console.log("valid credential");
        
    }else{
        console.log("invalid creadential");
        
    }
        })
})