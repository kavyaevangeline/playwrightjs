import {expect, test} from "@playwright/test"
test("new tab",async({browser})=>{
    let context=await browser.newContext()

    //creating multiple tabs manually

    let page=await context.newPage()
    await page.goto("https://www.flipkart.com/")

    let page2=await context.newPage()
    await page2.goto("https://www.redbus.in/")
})

test("new tab via user",async({browser})=>{
    let context=await browser.newContext()
    let page=await context.newPage()

    await page.goto("https://www.flipkart.com/search?q=laptop&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=on&as=off&as-pos=1&as-type=HISTORY")
    await page.locator("//div[@class='ZFwe0M row']/descendant::div[text()='Samsung Galaxy Book6 Pro Intel Core Ultra X7 - (32 GB/1 TB SSD/Windows 11 Home) NP940XJG Laptop']").click()
    page.waitForTimeout(3000)
    console.log(page.url());
    
    await page.goto("http://redbus.in/")
    await page.locator("//a[text()='Contact us']").click()
    await page.waitForTimeout(3000)
    console.log(page.url());
    
})

test("handling multiple tabs",async({browser})=>{
    let context=await browser.newContext()
    let page=await context.newPage()

     let homepg=await page.goto("https://www.flipkart.com/search?q=laptop&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=on&as=off&as-pos=1&as-type=HISTORY")
     let [page2]=await Promise.all([
     page.waitForEvent('popup'),
     page.locator("//div[@class='ZFwe0M row']/descendant::div[text()='Samsung Galaxy Book6 Pro Intel Core Ultra X7 - (32 GB/1 TB SSD/Windows 11 Home) NP940XJG Laptop']").click()])
        console.log(page2.url());
        await expect(page2.url()).not.toBe("https://www.flipkart.com/search?q=laptop&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=on&as=off&as-pos=1&as-type=HISTORY")
})

test("multiple tab",async({browser})=>{
     let context=await browser.newContext()
    let page=await context.newPage()

     let homepg=await page.goto("http://redbus.in/")
     let [page2]=await Promise.all([
        page.waitForEvent('popup'),
        page.locator("//a[text()='Contact us']").click()
     ])
     await page.locator("//span[text()='Account']").click()
})

test.only("handling multiple window",async({browser})=>{
     let context=await browser.newContext()
    let page=await context.newPage()

    await page.goto("https://demoapps.qspiders.com/ui/browser/multipleWindow?sublist=2")
    let [window2]=await Promise.all([
        page.waitForEvent('popup'),
        page.locator("//button[text()='Shop Now']").click(),
        await page.waitForTimeout(3000),
       
    ])
    await  window2.locator("//button[text()='Add to Cart']").click()
   
    let title1=await page.title()
     expect(window2.title).not.toBe(title1)
})