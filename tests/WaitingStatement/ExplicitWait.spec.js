import {test} from "@playwright/test"
test("explicit wait",async({page})=>{
        await page.goto("https://www.amazon.in/")
        //wait for element state
        await page.locator("input#twotabsearchtextbox").waitFor({state:'visible',timeout:3000})
        //wait for selector
        await page.waitForSelector("input#twotabsearchtextbox",{state:'attached'})
        await page.locator("input#twotabsearchtextbox").fill("shoes")
        //wait for text
        await page.locator("//div[@role='row']",{hasText:" for men casual"}).waitFor()
        let alltext=await page.locator("//div[@role='row']").allTextContents()
        console.log(alltext);
        
})

test("wait for navigation",async({page})=>{
        page.goto("https://www.amazon.in/")
        await Promise.all([
                //wait for navigation
            page.waitForNavigation({waitUntil:'domcontentloaded'}),//load
            page.click("#nav-cart-text-container")
        ])


})

test("wait for load state",async({page})=>{
       await page.goto("https://www.amazon.in/")
       await page.click("#nav-cart-text-container")
       //wait for load state
        await page.waitForLoadState('networkidle',{timeout:3000})//load
        await page.waitForLoadState('domcontentloaded',{timeout:2000})
        await page.waitForLoadState('load',{timeout:5000})
})

test("wait for event",async({page})=>{
        await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
        await page.fill("#writeArea","i am downloading")
        let [downloadfile]=await Promise.all([
                //wait for event
                  page.waitForEvent('download'),
                page.click("#downloadButton")
        ])
       console.log(await downloadfile.path);
       
})