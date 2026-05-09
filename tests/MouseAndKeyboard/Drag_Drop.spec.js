import {test} from "@playwright/test"
test.only("drag & drop target",async({page})=>{
    // drag and drop to target
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop?sublist=0")
    await page.getByText("Drag Me").hover()
    await page.waitForTimeout(3000)
    await page.mouse.down()
    await page.waitForTimeout(3000)
    await page.mouse.move(100,200)
    await page.mouse.up()
    await page.waitForTimeout(3000)

})

test("d&d location",async({page})=>{
    //drag and drop by taking element location
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
    await page.getByText("Mobile Charger").hover()
     await page.waitForTimeout(3000)
    await page.mouse.down()
    let mobileacc=await page.locator("//div[text()='Mobile Accessories']/..").boundingBox()
    await page.mouse.move(mobileacc.x,mobileacc.y)
     await page.waitForTimeout(3000)
    await page.mouse.up()
     await page.waitForTimeout(3000)
})

test("drag to",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
    let source= page.getByText("Mobile Charger")
    let target= page.locator("//div[text()='Mobile Accessories']/..")
    await page.waitForTimeout(3000)
    await source.dragTo(target)
    await page.waitForTimeout(3000)
})