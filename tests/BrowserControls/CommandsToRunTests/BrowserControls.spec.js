import {test} from "@playwright/test"
test("browser controls",async({page})=>{
    
    //to get size of the viewport
    let size1=await page.viewportSize()
    console.log(size1);
    await page.goto("https://www.flipkart.com/")

    //to set the viewport size
    await page.setViewportSize({width:1000, height:500})
    let size=await page.viewportSize()
    
    console.log(size);

     //to get the page title
    let title1=await page.title()
    console.log(title1);
    await page.goto("https://www.google.com/")

    //to get the page title
    let title=await page.title()
    console.log(title);

    //to get the page url
    let url=await page.url()
    console.log(url);
    
})