import {test} from "@playwright/test"
import fs from "fs"

let datafile=fs.readFileSync("C:/Users/hp/OneDrive/Desktop/playwright/testData/Arrayofobject.json")
let data=JSON.parse(datafile)

test("read data single object",async ({page}) => {
    await page.goto(data.url)
    await page.locator("input#username").fill(data.username)
    await page.locator("input#password").fill(data.password)
    await page.getByRole("button",{name:"Submit"}).click()
    await page.waitForTimeout(3000)
    let title=await page.title()
    console.log(title);

    if(title=="Logged In Successfully | Practice Test Automation"){
        console.log("valid credential");
        
    }else{
        console.log("invalid creadential");
        
    }
})

test.only("array of object",async({page}) => {
    //cant use for each loop
    for (let df of data) {
        let url=df.url
        let username=df.username
        let password=df.password

        await page.goto(url)
    await page.locator("input#username").fill(username)
    await page.locator("input#password").fill(password)
    await page.getByRole("button",{name:"Submit"}).click()
    await page.waitForTimeout(3000)
    let title=await page.title()
    console.log(title);

    if(title=="Logged In Successfully | Practice Test Automation"){
        console.log("valid credential");
        
    }else{
        console.log("invalid creadential");
        
    }
    }
})