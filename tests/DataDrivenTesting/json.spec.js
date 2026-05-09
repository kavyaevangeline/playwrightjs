import {test} from "@playwright/test"
import fs from "fs"
let datafile=fs.readFileSync("C:/Users/hp/OneDrive/Desktop/playwright/testData/practjson.json")
let data=JSON.parse(datafile)

test("read data from json",async ({page}) => {
    console.log(data);
    console.log(data.greet);
       
})

test.only("array of object",async ({page}) => {
    data.forEach(element => {
        console.log(element.greet);
        console.log(element);//3 times it prints the object
        
    });
})