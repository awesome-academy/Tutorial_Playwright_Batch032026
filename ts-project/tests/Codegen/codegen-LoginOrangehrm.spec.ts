import { test, expect } from '@playwright/test';

test('Login Orangehrm test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  
  // Hành động nhập liệu
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();

  // Kiểm tra kết quả (Do Codegen sinh ra ở Bước 3)
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});