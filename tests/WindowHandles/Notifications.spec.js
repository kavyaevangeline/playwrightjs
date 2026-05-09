import {test} from "@playwright/test"
test("notification",async({browser})=>{
    let context=await browser.newContext({permissions:["notifications","microphone","camera","geolocation"]})
    let page=await context.newPage()
    await page.goto("http://demoapps.qspiders.com/ui/browserNot?sublist=0")
    await page.getByRole("button",{name:'Notification'}).click()
    let result=await page.evaluate(()=>{return Notification.requestPermission()})
    console.log(`permission:${result}`);
    //revoke all permisssions
    await context.clearPermissions()
    let result2=await page.evaluate(()=>{return Notification.requestPermission()})
    console.log(`permission:${result2}`);
  
    
})