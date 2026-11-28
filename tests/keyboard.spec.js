var {test} = require('@playwright/test');

test("how to execute keyboard actions" , async function({page}) {

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator("//input[@id='name']").fill("chandra");

    await page.keyboard.press("Control+A");

    await page.keyboard.press("Control+C");

    await page.keyboard.press("Tab");

    await page.keyboard.press("Control+v");

     await page.keyboard.press("Tab");

    await page.keyboard.press("Control+v");

     await page.keyboard.press("Tab");

    await page.keyboard.press("Control+v");

   

})



test("how to execute keyboard actions 22" , async function({page}) {

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator("//input[@d='nam']").fill("chandra");

    await page.keyboard.press("Control+A");

    await page.keyboard.press("Control+C");

    await page.keyboard.press("Tab");

    await page.keyboard.press("Control+v");

     await page.keyboard.press("Tab");

    await page.keyboard.press("Control+v");

     await page.keyboard.press("Tab");

    await page.keyboard.press("Control+v");

   

})