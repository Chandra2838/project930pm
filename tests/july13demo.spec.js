const { test, expect } = require('@playwright/test');

test.describe('@regression', () => {

  test('valid login', async ({ page }) => {
    const username_xpath = "//input[@name='email']";
    const password_xpath = "//input[@name='pass']";
    const loginButton_xpath = "//button[@name='login']";

    await page.goto('https://www.facebook.com/');
    await page.locator(username_xpath).fill('your_valid_email@example.com');
    await page.locator(password_xpath).fill('your_valid_password');
    await page.locator(loginButton_xpath).click();

    await expect(page).toHaveURL(/facebook\.com/);
  });

  test('invalid login', async ({ page }) => {
    const username_xpath = "//input[@name='email']";
    const password_xpath = "//input[@name='pass']";
    const loginButton_xpath = "//button[@name='login']";
    const error_xpath = "//div[contains(text(),'The email or password you entered')]";

    await page.goto('https://www.facebook.com/');
    await page.locator(username_xpath).fill('invalid@example.com');
    await page.locator(password_xpath).fill('wrongpassword');
    await page.locator(loginButton_xpath).click();

    await expect(page.locator(error_xpath)).toBeVisible();
  });
});

