import {test} from "@playwright/test"
test("auto suggestion",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("#twotabsearchtextbox").fill("shoes")
    await page.locator("[class='s-suggestion-container']").first().waitFor()
    let autosugg=await page.locator("[class='s-suggestion-container']").all()
    for (let option of autosugg) {
        let text=await option.textContent()
        if(text.includes(' organizer')){
            await option.click()
            break
        }
    }
    await page.waitForTimeout(3000)
})

test.only("auto sugg",async({page})=>{
     await page.goto("https://www.amazon.in/")
    await page.locator("#twotabsearchtextbox").fill("shoes")
    await page.waitForSelector("(//div[@class='s-suggestion-container'])[1]")
    for(let count=1;count<=3;count++){
         await page.keyboard.press("ArrowDown")
         await page.waitForTimeout(4000)
   
    }
    await page.keyboard.press("Enter")
    await page.waitForTimeout(4000)
})