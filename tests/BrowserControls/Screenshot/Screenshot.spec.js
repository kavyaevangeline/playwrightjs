import {chromium, test} from "@playwright/test"
test("screenshot",async({page})=>{
    await page.goto("https://www.google.com/")

    //single screenshot
    await page.screenshot({path:"screenshot/screenshot.png"})
//2:40
    //multiple screenshot
    let time=new Date().getTime()
    await page.screenshot({path:`screenshot/page-${time}.png`})
})

test("close browser", async({browser})=>{
let context=await browser.newContext()
let page=await context.newPage()
await browser.close()
page.goto("https://www.google.com/")
})