import { expect, test } from '@playwright/test';

test('Debug Invalid Login', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  // Cố tình nhập sai password
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'WRONG_PASS');
  await page.click('#login-button');

  // Lấy error message để debug
  const errorMsg = await page.locator('[data-test="error"]').textContent();
  console.log('📌 Error Message:', errorMsg);

  // Verify error hiển thị
  await expect(page.locator('[data-test="error"]')).toBeVisible();

  // Assert sai để kích hoạt screenshot/video
  await expect(page).toHaveURL('https://www.saucedemo.com/');

});
