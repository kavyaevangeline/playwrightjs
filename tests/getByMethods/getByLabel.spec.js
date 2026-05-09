import {test} from "@playwright/test"
test("get by methods",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/login")
    await page.getByLabel("Email:").fill("kavitha@gmail.com")

    // for partial text
     await page.getByLabel("Email",{exact:false}).fill("kavitha@gmail.com")

    // get by placeholder
     await page.getByPlaceholder("Search ",{exact:false}).fill("computer")

    // get by text
    await page.getByText("Electronics").click()

    // get by alt text
    await page.getByAltText("nopCommerce demo store",{exact:true}).click()

    // get by title
    await page.goto("https://demo.nopcommerce.com/electronics")
    await page.getByTitle("Show products in category Camera & photo").first().click()

    // get by role
    await page.getByRole('link',{name:' Camera & photo '}).first().click()
    
    //get by test id
    await page.goto("https://www.saucedemo.com/")
    await page.getByTestId('username').fill("ghhhg")
    await page.getByTestId('password').fill("hghg")
    await page.getByTestId('login-button').click()
})

test("get by placeholder",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/login")
    await page.getByPlaceholder("Search store").fill("computer")
})