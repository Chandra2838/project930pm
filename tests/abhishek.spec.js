const { test, expect } = require('@playwright/test');

test.describe('@regression', () => {
  test('valid login', async ({ page }) => {
    const emailXpath = "//input[@name='email']";
    const passwordXpath = "//input[@name='pass']";
    const loginButtonXpath = "//span[text()='Log in']";

    await page.goto('https://www.facebook.com/');
    await page.locator(emailXpath).fill('your_email@example.com');
    await page.locator(passwordXpath).fill('your_password');
    await page.locator(loginButtonXpath).click();

    await expect(page).toHaveURL(/facebook.com/);
  });

  test('invalid login', async ({ page }) => {
    const emailXpath = "//input[@name='email']";
    const passwordXpath = "//input[@name='pass']";
    const loginButtonXpath = "//button[@name='login']";
    const errorMessageXpath = "//div[contains(@class,'_9ay7')]";

    await page.goto('https://www.facebook.com/');
    await page.locator(emailXpath).fill('wrong_email@example.com');
    await page.locator(passwordXpath).fill('wrong_password');
    await page.locator(loginButtonXpath).click();

    await expect(page.locator(errorMessageXpath).first()).toBeVisible({ timeout: 10000 });
  });
});