import { test, expect } from '@playwright/test';

test.describe('Login tests', () => {

  test.beforeEach(async ({ page }) => {
    console.log('🔹 Trước mỗi test: mở trang login');
    await page.goto('https://www.saucedemo.com/');
  });

  test.afterEach(async ({ page }, testInfo) => {

    if (testInfo.status !== testInfo.expectedStatus) {

      console.log('❗ Test fail → chụp screenshot');

      await page.screenshot({
        path: `screenshots/${testInfo.title}.png`,
        fullPage: true
      });

    }

  });

  test('✅ Login thành công', async ({ page }) => {

    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    await expect(page).toHaveURL(/inventory.html/);

  });

  test('❌ Login thất bại - user bị khóa', async ({ page }) => {

    await page.fill('#user-name', 'locked_out_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    await expect(page.locator('[data-test="error"]'))
      .toContainText('Sorry, this user has been locked out.');

  });

});