var {test} = require('@playwright/test');


test("validate the facebook login function " , async function({page}){



    await page.goto("https://www.facebook.com/"); // goto are responsible to render you on the  website 

    await page.locator("//input[@name='email']").fill("chnadrashekhar@123");

    await page.locator("//input[@name='pass']").fill("123456");

    await page.pause();

})