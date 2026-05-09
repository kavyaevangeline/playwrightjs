import {test} from "@playwright/test"
test("scroll",async({page})=>{
   await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical")
   await page.waitForTimeout(2000)
//    scrollIntoViewIfNeeded() → automatically scrolls the page just enough to bring that checkbox into the visible area (viewport), but only if it’s not already visible.
// Useful when:
// Element is hidden below the screen
   await page.locator("//input[@type='checkbox']").scrollIntoViewIfNeeded()
   await page.waitForTimeout(2000)
//    (x-horizontal,y-vertical)
   await page.mouse.wheel(0,1000)
   await page.waitForTimeout(3000)
   await page.mouse.wheel(0,-2000)

   await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabHorizontal")
   await page.waitForTimeout(2000)
   await page.mouse.wheel(1000,0)
    await page.waitForTimeout(2000)
   await page.mouse.wheel(-2000,0)
    await page.waitForTimeout(2000)
   await page.mouse.wheel(1000,1000)
    await page.waitForTimeout(2000)
})