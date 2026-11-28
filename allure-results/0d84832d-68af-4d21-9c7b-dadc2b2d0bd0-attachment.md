# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: datadriven.spec.js >> data driven testing shekhar
- Location: tests\datadriven.spec.js:6:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", waiting until "load"

```

# Test source

```ts
  1  | var {test} = require('@playwright/test');
  2  | 
  3  | import {logindata} from './data/userdata.json';
  4  | 
  5  | for(var user of logindata){
  6  | test("data driven testing " + user.username , async function({page}){
  7  | 
> 8  |     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
     |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
  9  | 
  10 |     await page.locator("//input[@name='username']").fill(user.username);
  11 | 
  12 |     await page.locator("//input[@name='password']").fill(user.password);
  13 | 
  14 |     await page.waitForTimeout(2000);
  15 | })
  16 | }
```