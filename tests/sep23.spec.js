var {test,expect} = require('@playwright/test');
 
// before each executes before each and every test case 
test.beforeEach( async ({page})=>{
    
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    

    await page.locator("//span[text()='Log in']").click()
})



test("test1 "  , async ({page})=>{
 await expect(page.locator("//h6[text()='Dashboard']")).toBeVisible();
})


test.only("test2 "  , async ({page})=>{
   await page.locator("//span[text()='PIM']").click();

   await expect(page.locator("//h6[text()='PIM']")).toBeVisible();
})


//.only : if in a single file we have multiple test cases and i want to run any one of them then we use only()