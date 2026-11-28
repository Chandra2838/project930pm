var {test} = require('@playwright/test');

test("how to work with table " , async function({browser}){
 
    const contextA = await browser.newContext();

    const page= await contextA.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/"); 


       await page.locator("//input[@id='datepicker']").click();

       while(true){
       var month =  await page.locator("//span[@class='ui-datepicker-month']").textContent();

       var year = await page.locator("//span[@class='ui-datepicker-year']").textContent();

       if(month=="August" && year=="2027"){

             break;
       }else{

         await page.locator("//span[text()='Next']").click();
       }
    }

       await page.locator("//a[text()='22']").click();

       await page.pause();

   await page.waitForTimeout(9000);


   
    
})

// how to work on incognito 