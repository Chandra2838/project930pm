var  {test} = require('@playwright/test');

test("facebook login action " , async function({page}){


    await page.goto("https://www.facebook.com/");

    await page.locator("//input[@name='email']").fill("chandra");
})