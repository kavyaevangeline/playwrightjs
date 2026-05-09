import {test as base} from "@playwright/test"
import Vtigerlogin from "../../testData/Vtigerlogin.json"

export const test=base.extend({
    login:[async({page},use)=>{
        await page.goto(Vtigerlogin.url)
        await page.locator('[name="user_name"]').fill(Vtigerlogin.username)
        await page.locator('[name="user_password"]').fill(Vtigerlogin.password)
        await page.locator('#submitButton').click()
        await page.waitForLoadState('networkidle')
        console.log('setup')

        await use()
        console.log('teardown')
    }
    ,{auto: true}]
})
// export default test1