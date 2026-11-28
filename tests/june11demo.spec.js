var {test, expect} = require('@playwright/test');

test('validate the facebook login page and fields', async ({ page }) => {
  await page.goto('https://www.facebook.com/', { waitUntil: 'domcontentloaded' });

  await expect(page).toHaveTitle(/Facebook/i);
  await expect(page.locator("xpath = //input[@name='email']")).toBeVisible();
  await expect(page.locator("xpath = //input[@name='pass']")).toBeVisible();

  await page.locator("xpath = //input[@name='email']").fill('qa.user@example.com');
  await page.locator("xpath = //input[@name='pass']").fill('Test@12345');

  await expect(page.locator("xpath = //input[@name='email']")).toHaveValue('qa.user@example.com');
  await expect(page.locator("xpath = //input[@name='pass']")).toHaveValue('Test@12345');
});

test('validate the facebook signup form with xpath selectors', async ({ page }) => {
  await page.goto('https://www.facebook.com/', { waitUntil: 'domcontentloaded' });

  await page.locator("xpath = //a[contains(@data-testid,'open-registration-form')]").click();
  await expect(page.locator("xpath = //div[contains(@id,'reg_box')]")).toBeVisible();

  await page.locator("xpath = //input[@name='firstname']").fill('QA');
  await page.locator("xpath = //input[@name='lastname']").fill('Tester');
  await page.locator("xpath = //input[@name='reg_email__']").fill('qa.tester@example.com');
  await page.locator("xpath = //input[@name='reg_passwd__']").fill('SecurePass@123');

  await page.locator("xpath = //select[@id='day']").selectOption('10');
  await page.locator("xpath = //select[@id='month']").selectOption('6');
  await page.locator("xpath = //select[@id='year']").selectOption('1995');

  await page.locator("xpath = //label[contains(.,'Female')]/input[@type='radio']").check();

  await expect(page.locator("xpath = //input[@name='firstname']")).toHaveValue('QA');
  await expect(page.locator("xpath = //input[@name='lastname']")).toHaveValue('Tester');
  await expect(page.locator("xpath = //input[@name='reg_email__']")).toHaveValue('qa.tester@example.com');
  await expect(page.locator("xpath = //input[@name='reg_passwd__']")).toHaveValue('SecurePass@123');
});