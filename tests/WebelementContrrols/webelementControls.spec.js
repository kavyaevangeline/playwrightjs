import {test} from "@playwright/test"
test("webelement controls",async({page})=>{
        await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
        // fill
        await page.locator("#name").fill("kavya")
        //input value
        let name=await page.locator("#name").inputValue()
        console.log(name);
        
        //type
        await page.locator("#email").type("kav@gmail.com")
        //input value
        let email=await page.locator("#email").inputValue()
        console.log(email);
        
        //click
        await page.getByText("Register").nth(1).click()
        // await page.pause(3000)

        // inner text
        let innertext=await page.locator("//section[@class='poppins text-[14px]' and text()='Text Field']").innerText()
        console.log(innertext);
        
        let textcontent=await page.locator("//section[@class='poppins text-[14px]' and text()='Text Field']").textContent()
        console.log(textcontent);
        
        //all text contents
        let alltextcontent=await page.locator("//section[@class='poppins text-[14px]']").allTextContents()
        console.log(alltextcontent);

        //get attribute
        await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")
        let attribute=await page.locator("#domain_a").getAttribute("value")
        console.log(attribute);
        
        //all
        let all=await page.locator("//input").all()
        console.log(all);

        await page.locator("//article[@class='flex flex-col gap-2']").first().waitFor()
        let checkbox=await page.locator("//article[@class='flex flex-col gap-2']").all()
        console.log(checkbox);
        
        //is visible
        let visible=await page.locator("//input[@type='submit']").isVisible()
        console.log(visible);

        //is displayed
        let display=await page.locator("//p[@class='flex']").isDisabled()
        console.log(display);

        //is checked
        await page.goto("https://demoapps.qspiders.com/ui/radio?sublist=0")
        let check=await page.locator("//input[@type='radio' and @value='Upi']").isChecked()
        console.log(check);
        

        //is editable
        // let edit= await page.locator("//p[@class='flex']").isEditable()
        // console.log(edit);
         await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
        let edit=await page.locator("#name").isEditable()
        console.log(edit);
        
        //wait for
        await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")
        await page.locator("#domain_a").waitFor({state:'visible',timeout:3000})
        
        
})