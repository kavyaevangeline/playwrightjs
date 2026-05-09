import {test} from "@playwright/test"
test("keyboard",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    // await page.locator("#name").type("kavya")
    // await page.type("#name","kavya")

    // await page.locator("#name").click()
    // await page.keyboard.type("kavya")

    //insert text
    await page.locator("#name").click()
    await page.keyboard.insertText("kavya")
    await page.waitForTimeout(3000)

    //down and up
    await page.keyboard.down("Space")
    await page.keyboard.up("Space")  
    await page.keyboard.down('G')
    await page.keyboard.up('G')
    await page.keyboard.down("Space")
    await page.keyboard.up("Space")
    await page.keyboard.type("evangeline")
    // await page.keyboard.up("Ge")
    await page.waitForTimeout(3000)

    //press
    await page.keyboard.press("Tab")
    await page.keyboard.type("kavya@gmail.com")
    await page.waitForTimeout(3000)
    await page.keyboard.press("Control+A")
    await page.keyboard.press("Control+C")
    await page.waitForTimeout(3000)
    await page.keyboard.press("Tab")
    await page.keyboard.press("Control+V")
    await page.waitForTimeout(3000)

})