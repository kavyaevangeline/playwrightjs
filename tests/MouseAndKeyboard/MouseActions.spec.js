import {test} from "@playwright/test"
test("mouse action",async({page})=>{
        await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
        //default left click
        await page.locator("#btn").click()
        await page.waitForTimeout(2000)

        //right click
        await page.getByText("Right Click",{exact:true}).click()
        await page.locator("#btn_a").click({button:'right'})
        await page.waitForTimeout(2000)

        //double click
        await page.getByText("Double Click",{exact:true}).click()
        await page.locator("#btn_a").dblclick()
        await page.waitForTimeout(3000)
        await page.locator("#btn_b").click({clickCount:2})
        await page.waitForTimeout(3000)

        //click and hold--------down and up
        await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0")
        await page.locator("#circle").hover()
        await page.mouse.down()
        await page.waitForTimeout(2000)
        await page.mouse.up()
        await page.waitForTimeout(3000)

        //diabled or hidden button
        await page.goto("https://demoapps.qspiders.com/ui/button/buttonDisabled?sublist=4")
        // await page.locator("#submit").click({force:true})
        await page.waitForTimeout(2000)
        await page.locator("#submit").dispatchEvent('click')
        await page.waitForTimeout(2000)

        //mouse hover
        await page.goto("https://demoapps.qspiders.com/ui/mouseHover?sublist=0")
        // await page.waitForTimeout(2000)
        await page.locator("//img[@class='w-5 h-5 mt-5 ml-3 cursor-pointer ']").hover({timeout:3000})
        await page.mouse.move(100,200)

        //shift + click
         await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
        await page.locator("#btn").click()
        // await page.waitForTimeout(2000)
        await page.getByText("Right Click",{exact:true}).click({modifiers:['Shift']})
        await page.getByText("Right Click",{exact:true}).click({button:'left'})
        await page.getByText("Right Click",{exact:true}).click({button:['left']})
})