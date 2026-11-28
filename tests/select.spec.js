var {test} = require('@playwright/test');


test("how to va;lidate the dropdown" , async function({page}){

 await page.goto("https://testautomationpractice.blogspot.com/");

 // how to handel the single file upload  

await page.locator("//input[@id='singleFileInput']").setInputFiles("files/Chapter 5 new machinelearning.pdf");


// how to handel multiple file upload 
await page.locator("//input[@id='multipleFilesInput']").setInputFiles(["files/Chapter 5 new machinelearning.pdf" , "files/Appium with java Course carriculam.pdf"]);


 await page.pause();

})