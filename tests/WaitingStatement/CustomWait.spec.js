import {test} from "@playwright/test"
test("custom wait", async({page})=>{
        await page.goto("https://www.amazon.in/")
        await page.locator("#twotabsearchtextbox").fill("hp laptop")
        //custom wait
         await page.waitForFunction(()=>{let all=document.querySelectorAll('.s-suggestion-container')
            return all.length>1
         })
        let autosug=await page.locator("//div[@class='s-suggestion-container']").allTextContents()
        console.log(autosug);
         
})

test("custom wait 2",async({page})=>{
        await page.goto("https://www.amazon.in/")
        await page.waitForFunction(()=>{return document.readyState==='complete'})
        await page.locator("#twotabsearchtextbox").fill("mac")
})