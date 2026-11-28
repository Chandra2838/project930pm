var {test} = require('@playwright/test');

test("validate the mouse actions" , async function({page}){

      

    await page.goto("https://vinothqaacademy.com/mouse-event/");

//     // how to perform hover
//     await page.locator("//button[text()='Point Me']").hover();

// // how to perfoem drag and drop
//     await  page.locator("//p[text()='Drag me to my target']").dragTo(page.locator("//p[text()='Drop here']"));


//     // how to perform double click  

//     await page.locator("//button[text()='Copy Text']").dblclick();

//     // how to perform right click with the mouse 

    await page.locator("//button[text()='Right Click Me']").click({
        button: "right"
    });


await page.waitForTimeout(2000); // 1000 milisecond = 1 sec 

await page.locator("//button[text()='Edit']").click();

await page.pause();

    

})