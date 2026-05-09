import HomePOM from "../../PageObjectModel/Project/HomePom.page"
import OrganisationPOM from "../../PageObjectModel/Project/OrganisationPOM.page"
import {test} from "../Fixtures/CustomFixture.spec"

test("delete organisation", async ({page})=>{
   page.on("dialog",async(dialog)=>{
        await dialog.accept()
   })

            let home = new HomePOM(page)
            await home.clickonorganisation()
            await page.waitForLoadState('networkidle')

            console.log('Number of delete links found:', await page.locator('a:has-text("del")').count())
            for(let i=0; i<5; i++){
                const deleteLink = page.locator('a:has-text("del")').first()
                if(await deleteLink.count() === 0) break;
                await deleteLink.click()
                await page.waitForLoadState('networkidle')
            }
})