# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: sep23.spec.js >> test2 
- Location: tests\sep23.spec.js:19:1

# Error details

```
TypeError: expect(...).click is not a function
```

# Test source

```ts
  1  | var {test,expect} = require('@playwright/test');
  2  |  
  3  | // before each executes before each and every test case 
  4  | test.beforeEach( async ({page})=>{
  5  |     
  6  |     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  7  |     await page.locator("//input[@name='username']").fill("Admin");
  8  |     await page.locator("//input[@name='password']").fill("admin123")
  9  |     await page.locator("//button[@type='submit']").click();
  10 | })
  11 | 
  12 | 
  13 | 
  14 | test("test1 "  , async ({page})=>{
  15 |  await expect(page.locator("//h6[text()='Dashboard']")).toBeVisible();
  16 | })
  17 | 
  18 | 
  19 | test("test2 "  , async ({page})=>{
  20 |    await page.locator("//span[text()='PIM']").click();
  21 | 
> 22 |    await expect(page.locator("//h6[text()='PIM']")).click();
     |                                                     ^ TypeError: expect(...).click is not a function
  23 | })
```