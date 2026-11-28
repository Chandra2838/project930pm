var {test} = require('@playwright/test');

test("validate the alert" , async function({page}){

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog' ,async dialog =>{

        await page.waitForTimeout(2000);
        await dialog.dismiss();
        
    })

    await page.locator("//button[text()='confirmation alert']").click();


    
})