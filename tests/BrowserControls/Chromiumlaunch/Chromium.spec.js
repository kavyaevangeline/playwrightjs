import {chromium, firefox, webkit, test} from "@playwright/test"
test("instance",async()=>{
    let browser=await webkit.launch()
    let context=await browser.newContext()
    let page=await context.newPage()
    await page.goto("https://www.google.com/")

})