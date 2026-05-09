import {test} from "@playwright/test"
test("single dropdown",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
    await page.locator("#select3").selectOption({value:'Poland'})
    await page.locator('#select3').selectOption({index:4})
    await page.locator("#country_code").selectOption({label:'+91'})
    await page.waitForTimeout(3000)

}) 

test.only("multiple dropdown",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1")
    await page.waitForTimeout(3000)
    await page.locator("#select-multiple-native").selectOption([{value:"Mens Casual Premium Slim Fit T-Shirts "},{value:"Mens Casual Slim Fit"},{value:"White Gold Plated Princess"}])
    await page.getByText("Add").click()
    await page.waitForTimeout(3000)
})  


test("custom dropdown",async({page})=>{
    await page.goto("https://www.amazon.in/s?k=shoes&ref=nb_sb_noss")
    await page.locator("[class='a-button-text a-declarative']").click()
    await page.locator("[class='a-dropdown-link']").first().waitFor()
    let options=await page.locator("[class='a-dropdown-link']").all()
    for (let option of options) {
       let text=await option.textContent()
       if(text.includes('Price: High to Low')){
        option.click()
       }
    }
    await page.waitForTimeout(3000)
})

test("custom dropdown xpath",async({page})=>{
    await page.goto("https://www.amazon.in/s?k=shoes&ref=nb_sb_noss")
     await page.locator("[class='a-button-text a-declarative']").click()
    await page.locator("[class='a-dropdown-link']").first().waitFor()
    let options=await page.locator("[class='a-dropdown-link']").all()
    let text="Price: Low to High"
    await page.locator(`//a[@class='a-dropdown-link' and text()="${text}"]`)
    await page.waitForTimeout(3000)
})