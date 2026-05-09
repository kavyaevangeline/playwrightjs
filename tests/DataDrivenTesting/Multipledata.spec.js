import {test} from "@playwright/test"
import data from "../../testData/multipledata.json"

test("read multiple data",async ({page}) => {

for (let d of data.valid) {
     await page.goto(d.url)
    await page.locator("input#username").fill(d.username)
    await page.locator("input#password").fill(d.password)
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

for (let d of data.invalid) {
     await page.goto(d.url)
    await page.locator("input#username").fill(d.username)
    await page.locator("input#password").fill(d.password)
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

//directly itterate over the object
//avoid code duplication
test("read multiple data directly itterate",async ({page}) => {

for (let key in data) {
    console.log(key);
    for (let d of data[key]) {
          await page.goto(d.url)
    await page.locator("input#username").fill(d.username)
    await page.locator("input#password").fill(d.password)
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
}
})