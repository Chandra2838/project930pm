var {test} = require('@playwright/test') ;


test("validate the facebook login function " , async function({page}){

    await page.goto("https://www.facebook.com/") ;// to render you on the website 

    await page.pause();

    await page.locator("//input[@name='email']").fill("chandra shekhar");

    await page.locator("//input[@name='pass']").fill("shekhar");


})