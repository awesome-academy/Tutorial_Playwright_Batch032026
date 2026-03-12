import { test, expect } from '@playwright/test';

test('Todomvc - thêm task, hoàn thành task và xóa task', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');

  //1. Thêm task
  await page.locator('.new-todo').fill('Học Playwright');
  await page.locator('.new-todo').press('Enter');

  // Kiểm tra: Task được thêm thành công
  await expect(page.locator('.todo-list li')).toHaveCount(1);

  // 2. Hoàn thành task
  await page.getByRole('checkbox', { name: 'Toggle Todo' }).check();

  // 3. Xóa task
  await page.getByRole('button', { name: 'Delete' }).click();

   // Kiểm tra: Task được xóa thành công
  await expect(page.locator('.todo-list li')).toHaveCount(0);

});