var {test} = require('@playwright/test')


test("how to uplod files " , async function({page}){

  await page.goto("https://testautomationpractice.blogspot.com/");


  await page.locator("//input[@id='singleFileInput']").setInputFiles("files12pm/final thesis640 (1).pdf");


  await page.locator("//input[@id='multipleFilesInput']").setInputFiles(["files12pm/final thesis640 (1).pdf","files12pm/Java Script with Playwright AI (7).pdf"])

  await page.pause();

})