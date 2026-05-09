import {test} from "@playwright/test"
test.only("test annotation-1",async({page})=>{
        console.log("test - 1");
        
})

test.skip("test annotation-2",async({page})=>{
        console.log("test - 2");
        
})

test.fail("test annoation-3",async({page})=>{
    console.log("test - 3");
    await page.goto("hjghghj8978")
    
})

//condtional skip
test("test annotation-4",async({browserName})=>{
        console.log("test - 4");
        test.skip(browserName==="chromium")
})

test.fixme("test annotation-5",async({page})=>{
    console.log("test - 5");
   await  page.goto("jhjhn")
})

test("test annotation-6",async({})=>{
    test.slow()
    console.log("test - 6");
    
})

test.describe("login",async()=>{
   test("valid creadentials",async()=>{
    console.log("valid creadential");
    
   })
   test("invalid credential",async()=>{
    console.log("invalid credentials");
    
   })
    
})

test("timeout",async()=>{
    console.log("set timeout");
    test.setTimeout(5000)
    
})
