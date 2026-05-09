import {test,expect} from"@playwright/test"
test("radio button",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/radio?sublist=0")
    await page.locator("//input[@value='Upi']")

    //asserting
    console.log( await page.locator("//input[@value='Upi']").isChecked());
    await page.waitForTimeout(3000)

    // await expect(await page.locator("//input[@value='Upi']")).toBeChecked()
    await expect(await page.locator("//input[@value='Upi']").isChecked()).toBeFalsy()
    await page.waitForTimeout(3000)
})

test("check box",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")
    await page.locator("#domain_a").check()

    //asserting
    await expect(await page.locator("#domain_a")).toBeChecked()
    await page.waitForTimeout(3000)
    await page.locator("#domain_a").uncheck()
    await expect(await page.locator("#domain_a")).toBeChecked()
    await page.waitForTimeout(3000)
})