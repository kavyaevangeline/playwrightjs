import {test} from "@playwright/test"
// test.use({actionTimeout:5000})
test("fill",async({page})=>{
        // page.setDefaultTimeout(3000)
        await page.goto("https://practicetestautomation.com/practice-test-login/")
        await page.locator("//input[@id='username']").fill("kavya")
        await page.locator("//input[@id='password']").fill("secret")
        await page.locator("//button[@id='submit']").click({timeout:3000})
})

test("click",async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.locator("//input[@id='username']").fill("kavya")
    await page.locator("//input[@id='password']").fill("secret")
    await page.locator("//button[@id='submit']").click()
})