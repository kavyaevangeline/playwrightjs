import {test} from "@playwright/test"
import path from "node:path"
import fs from "fs"

test("download files",async ({page}) => {
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.getByRole("textbox",{name:'Enter text here'}).fill("i am downloading file")
    await page.getByRole("button",{name:'Download'}).click()
    await page.waitForTimeout(3000)
})

test("download with waiting",async ({page}) => {
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.getByRole("textbox",{name:'Enter text here'}).fill("i am downloading file")
    let [downloadfile]=await Promise.all([
     page.waitForEvent('download'),
     page.getByRole("button",{name:'Download'}).click()])
     //where we are storing path
     let downloadfolder="C:/Users/hp/OneDrive/Desktop/playwright/DownloadFile"
     let filename=downloadfile.suggestedFilename()
   
    await downloadfile.saveAs(path.join(downloadfolder,filename))
     //  await downloadfile.saveAs(downloadfile.suggestedFilename())
     console.log(await downloadfile.path);
     
    await page.waitForTimeout(3000)
})
//travers back using directory name
test("traverse back",async ({page}) => {
     await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.getByRole("textbox",{name:'Enter text here'}).fill("i am downloading file")
    let [downloadfile]=await Promise.all([
     page.waitForEvent('download'),
     page.getByRole("button",{name:'Download'}).click()])
     //where we are storing path
     let downloadfolder="C:/Users/hp/OneDrive/Desktop/playwright/DownloadFile"
     let filename=downloadfile.suggestedFilename()
   //traverse back using directory
    await downloadfile.saveAs(path.join(__dirname,"../../DownloadFile",filename))
     //  await downloadfile.saveAs(downloadfile.suggestedFilename())
     console.log(await downloadfile.path);
      await page.waitForTimeout(3000)
})
//change the file name
test("change file name",async ({page}) => {
     await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.getByRole("textbox",{name:'Enter text here'}).fill("i am downloading file")
    await page.locator("#fileName").fill("newfile.txt")
    let [downloadfile]=await Promise.all([
     page.waitForEvent('download'),
     page.getByRole("button",{name:'Download'}).click()])
     //where we are storing path
     let downloadfolder="C:/Users/hp/OneDrive/Desktop/playwright/DownloadFile"
     let filename=downloadfile.suggestedFilename()
   //traverse back using directory
    await downloadfile.saveAs(path.join(__dirname,"../../DownloadFile",filename))
     //  await downloadfile.saveAs(downloadfile.suggestedFilename())
     console.log(await downloadfile.path);
      await page.waitForTimeout(3000)
})
//download to local system
test("download local system",async ({page}) => {
     await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.getByRole("textbox",{name:'Enter text here'}).fill("i am downloading file")
    await page.locator("#fileName").fill("newfile.txt")
    let [downloadfile]=await Promise.all([
     page.waitForEvent('download'),
     page.getByRole("button",{name:'Download'}).click()])
     //where we are storing path
     let downloadfolder="c:/Users/hp/OneDrive/Desktop/playwright files upload"
     let filename=downloadfile.suggestedFilename()
   //traverse back using directory
    // await downloadfile.saveAs(path.join(__dirname,"../../DownloadFile",filename))
      await downloadfile.saveAs(path.join(downloadfolder,filename))
     console.log(await downloadfile.path);
      await page.waitForTimeout(3000)
})
//to download without promise
test("to download without promise",async ({page}) => {
     await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.getByRole("textbox",{name:'Enter text here'}).fill("i am downloading file")
    await page.locator("#fileName").fill("file.txt")
    // let [downloadfile]=await Promise.all([
    //  page.waitForEvent('download'),
    //  page.getByRole("button",{name:'Download'}).click()])
    let download=page.waitForEvent('download')
    await page.getByRole("button",{name:'Download'}).click()
    let downloadfile=await download
     //where we are storing path
     let downloadfolder="c:/Users/hp/OneDrive/Desktop/playwright files upload"
     let filename=downloadfile.suggestedFilename()
   //traverse back using directory
    // await downloadfile.saveAs(path.join(__dirname,"../../DownloadFile",filename))
      await downloadfile.saveAs(path.join(downloadfolder,filename))
     console.log(await downloadfile.path);
      await page.waitForTimeout(3000)
})
//to verify whether it has downloaded in local system
test.only("verify download local system",async ({page}) => {
     await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.getByRole("textbox",{name:'Enter text here'}).fill("i am downloading file")
    await page.locator("#fileName").fill("file.txt")
    // let [downloadfile]=await Promise.all([
    //  page.waitForEvent('download'),
    //  page.getByRole("button",{name:'Download'}).click()])
    let download=page.waitForEvent('download')
    await page.getByRole("button",{name:'Download'}).click()
    let downloadfile=await download
     //where we are storing path
     let downloadfolder="c:/Users/hp/OneDrive/Desktop/playwright files upload"
     let filename=downloadfile.suggestedFilename()
   //traverse back using directory
    // await downloadfile.saveAs(path.join(__dirname,"../../DownloadFile",filename))
    let fullpath=path.join(downloadfolder,filename)
      await downloadfile.saveAs(path.join(downloadfolder,filename))
     console.log(await downloadfile.path);
      await page.waitForTimeout(3000)

      //verify
      if(fs.existsSync(fullpath)){
        console.log(`file exists : ${fullpath}`);
        
      }else{
        console.log(`no such file exists`);
        
      }
})