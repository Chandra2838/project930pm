//var {test} = require('@playwright/test');

const { chromium } = require('playwright');

(async () => {
  const userDataDir = './user_data'; // Path where cookies/cache will be saved
  
  // This opens a regular, non-incognito browser session that saves data to disk
  const context = await chromium.launchPersistentContext(userDataDir, {
    headless: false // Opens a visible browser window
  });

  const page = await context.newPage();
  await page.goto('https://www.facebook.com/');

  // Keep it open for a few seconds so you can see it before it closes
  await page.waitForTimeout(5000); 

  await context.close();
})();


   

