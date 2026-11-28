var {test, expect} = require("@playwright/test");


test("working on expect" , async function({page}){

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.locator("//input[@name='username']").fill("Admin");

    // await page.locator("//input[@name='password']").fill("adn123");

    // await page.locator("//button[text()=' Login ']").click();

    // how to validate any input value  in any text filed 

    await expect(page.locator("//input[@name='username']")).toHaveValue("Admin")

   // await expect(page.locator("//h6[text()='Dashboard']")).toBeVisible();

   // await expect (page.locator("//p[text()='Invalid credentials']")).toHaveText("Invalid credentials");

   await expect(page.locator("")).toBeChecked();


   await expect(page.locator("")).toBeFalsy();// 0 // null  // uncheck // unselceted 

   var result = await page.locater("xpath").toBeTruthy();

   await expect (page.locator("")).toBeTruthy();// 1 / value / checked / selected 

   
   
   
})
