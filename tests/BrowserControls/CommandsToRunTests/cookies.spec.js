import {test} from "@playwright/test"
test("cookies", async({browser})=>{
    let context=await browser.newContext()
    let page=await context.newPage()
    console.log(await context.cookies());
    await page.goto("https://www.google.com/")
    let cookies=await context.cookies()
    console.log(cookies);
    
})