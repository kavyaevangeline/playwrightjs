import {expect, test} from "@playwright/test"
test("frames", async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    let frame=await page.frames()
    console.log(frame.length);
    for (let option of frame) {
        console.log(await option.title());
        
    }
    console.log(await page.title());
    
})

test("frame approaches",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    // approach 1
    let frame1=await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1.html"})
    await frame1.locator("//input[@name='mytext1']").fill("kavya")
    await expect(await frame1.locator("//input[@name='mytext1']").inputValue()).toContain("kavya")
    await page.waitForTimeout(3000)

    //approach 2
    let frame2=await page.frameLocator("//frame[@src='frame_2.html']").locator("//input[@name='mytext2']")
    await frame2.fill("evange")
    await page.waitForTimeout(3000)

    //approach 3
    // Converts a frame element → Frame object
    let frame3=await page.locator("//frame[@src='frame_3.html']").contentFrame()
    await frame3.locator("//input[@name='mytext3']").fill("g")
    await page.waitForTimeout(3000)

    //-------------nested iframe
    let button=frame3.frameLocator("//iframe").locator("//span[@class='aDTYNe snByac OvPDhc OIC90c' and text()='Hi, I am the UI.Vision IDE']")
    await button.click()
    await page.waitForTimeout(3000)
})