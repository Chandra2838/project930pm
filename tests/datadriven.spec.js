var {test} = require('@playwright/test');

import {logindata} from './data/userdata.json';

for(const user of logindata){
test("data driven testing " + user.username , async function({page}){

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    console.log(user.username);
    await page.locator("//input[@name='username']").fill(user.username);

    await page.locator("//input[@name='password']").fill(user.password);

   // await page.locator("//button[@type='submit']").click();

    await page.waitForTimeout(2000);
})
}