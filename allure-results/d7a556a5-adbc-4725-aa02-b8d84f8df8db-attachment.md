# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: sep23.spec.js >> validate the login function 
- Location: tests\sep23.spec.js:4:1

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
```

# Test source

```ts
  1  | var {test} = require('@playwright/test');
  2  | 
  3  | 
  4  | test("validate the login function " , async function({page}){
  5  | 
  6  |     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  7  | 
  8  |     await page.pause();
  9  | 
> 10 |     await page.locator("//input[@name='username']").fill("Chandra");
     |                                                     ^ Error: locator.fill: Target page, context or browser has been closed
  11 | 
  12 |     await page.locator("//input[@name='password']").fill("shekhar");
  13 | })
```