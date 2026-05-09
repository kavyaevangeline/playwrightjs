import {test as base} from "@playwright/test"

let test=base.extend({
login:async({page},use)=>{
await page.goto("http://localhost:8888/")
await page.locator('//input[@name="user_name"]').fill("admin")
await page.locator('//input[@name="user_password"]').fill("admin")
await page.locator("input#submitButton").click()
await use(page)
}})

test('login',async({login})=>{
    
    await login.locator('//img[@src="themes/softed/images/user.PNG"]').hover({timeout:2000})
    await login.getByText('Sign Out').click()
})