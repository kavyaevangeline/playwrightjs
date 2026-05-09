import {test} from "@playwright/test"
import data from "../../testData/logindata.json"
import loginpage from "../../PageObjectModel/Project/LoginPage.page"

test("login",async ({page}) => {
    let login=new loginpage(page)
    let url=data.url
    let username=data.username
    let password=data.password

    //launch url
    await page.goto(url)

    //enter username
    await login.usernametextfield.fill(username)
    //enter password
    await login.passwordtextfield.fill(password)
    //click on submit
    await login.submitbutton.click()
    await page.waitForTimeout(3000)
})