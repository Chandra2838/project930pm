var {test} = require('@playwright/test');

test("first test case in playwright" , async function({page}){

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"); // goto is responsible to render you on website

await page.pause();
   

   await page.getByPlaceholder("Password").fill("admin123");

    await page.getByRole("textbox",{
        name : 'username'
    }).fill("Admin");

    //await page.getByText(' Login ').click();

    await page.locator("xpath = //button[text()=' Login ']").click();
})