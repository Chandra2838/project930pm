var{test} = require('@playwright/test');


test("how to downlaod file " , async function({page}){

    await page.goto("https://demo.automationtesting.in/FileDownload.html");

    await page.locator("//a[text()='Download']").nth(0).click();
    const downloadPromise = page.waitForEvent('download');


const download = await downloadPromise;

await download.saveAs('./downloads/myfile.pdf');

})