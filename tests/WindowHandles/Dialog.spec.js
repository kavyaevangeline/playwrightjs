import {expect, test} from "@playwright/test"
test("dialog default handle",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.getByRole("button",{name:'Simple Alert'}).click()
     await page.waitForTimeout(3000)
    await page.getByRole("button",{name:'Confirmation Alert'}).click()
    await expect(page.locator("#demo")).toContainText("Cancel")
     await page.waitForTimeout(3000)
    await page.getByRole("button",{name:'Prompt Alert'}).click()
    await expect(page.locator("#demo")).toContainText("cancelled ")
    await page.waitForTimeout(3000)

})

test("dialog page on",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    page.on("dialog",async(dialog)=>{dialog.accept()})

    await page.getByRole("button",{name:'Simple Alert'}).click()
    await page.getByRole("button",{name:'Confirmation Alert'}).click()
     await page.getByRole("button",{name:'Prompt Alert'}).click()

})

test("dialog with condition",async({page})=>{
     await page.goto("https://testautomationpractice.blogspot.com/")

    page.on("dialog",async(dialog)=>{
        if(dialog.type()=='alert'){
           await dialog.accept()
        }else if(dialog.type()=='confirm'){
            await dialog.accept()
        }else if(dialog.type()=='prompt'){
            await dialog.accept("aaaaaaaaa")
        }
    })

    await page.getByRole("button",{name:'Simple Alert'}).click()
    await page.waitForTimeout(3000)
    await page.getByRole("button",{name:'Confirmation Alert'}).click()
     await page.waitForTimeout(3000)
     await page.getByRole("button",{name:'Prompt Alert'}).click()
      await page.waitForTimeout(3000)
})

test("dialog assertion",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    page.on("dialog",async(dialog)=>{
        if(dialog.type()=='alert'){
            console.log(await dialog.message());
           await dialog.accept()
        }else if(dialog.type()=='confirm'){
            console.log(await dialog.message());
            await dialog.accept()
        }else if(dialog.type()=='prompt'){
            if(dialog.defaultValue=='aaaaaaaaa'){
                 console.log(await dialog.defaultValue());
            }else{
                await dialog.accept("aaaaaaaaa")
            }    
        }
    })

      await page.getByRole("button",{name:'Simple Alert'}).click()
    await page.waitForTimeout(3000)
    await page.getByRole("button",{name:'Confirmation Alert'}).click()
     await expect(await page.locator('#demo')).toContainText('OK')
     await page.waitForTimeout(3000)
     await page.getByRole("button",{name:'Prompt Alert'}).click()
     await expect(await page.locator('#demo')).toContainText('aaaaaaaaa')
      await page.waitForTimeout(3000)

})

// page.once

test.only("dialog page.once",async ({page}) => {
     await page.goto("https://testautomationpractice.blogspot.com/")

      await page.getByRole("button",{name:'Simple Alert'}).click()
     await page.waitForTimeout(3000)
    await page.getByRole("button",{name:'Confirmation Alert'}).click()
   
     await page.waitForTimeout(3000)
     page.once("dialog",async(dialog)=>{ dialog.accept("aaa")})
    await page.getByRole("button",{name:'Prompt Alert'}).click()
    await page.waitForTimeout(3000)

    await page.reload()
     await page.getByRole("button",{name:'Prompt Alert'}).click()
      await page.waitForTimeout(3000)
})