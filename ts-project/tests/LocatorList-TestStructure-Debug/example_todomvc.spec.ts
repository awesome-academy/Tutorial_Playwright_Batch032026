import { test, expect } from '@playwright/test';

test('TodoMVC - add task, complete task and delete task', async ({ page }) => {
  // 1. Truy cập trang TodoMVC
  await page.goto('https://demo.playwright.dev/todomvc');

  const newTodo = page.locator('.new-todo');
  const todoItems = page.locator('.todo-list li');

  // 2. Thêm  1 task
  await newTodo.fill('New task');
  await newTodo.press('Enter');

  //  Assert: (todoItems).toHaveCount(1);
  await expect(todoItems.first()).toHaveText('New task');

  // 3. Đánh dấu task là hoàn thành
  await todoItems.first().locator('.toggle').check();

  //  Assert: task có class completed
  await expect(todoItems.first()).toHaveClass(/completed/);

  // 4. Hover và xóa task
  await todoItems.first().hover();
  await todoItems.first().locator('.destroy').click();

  // Assert: kiểm tra task đã bị xóa
  await expect(todoItems.first()).not.toBeVisible();
});