import { expect, test } from "@playwright/test";

test("Manage Todo List", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc");
  const input = page.locator(".new-todo");

  // add 3 task
  await input.fill("Task A");
  await input.press("Enter");
  await input.fill("Task B");
  await input.press("Enter");
  await input.fill("Task C");
  await input.press("Enter");

  // checked task B
  const items = page.locator(".todo-list li");
  await items.nth(1).locator(".toggle").check();

  // verify task A
  await expect(items.first()).toHaveText("Task A");

  // Delete task C
  const taskC = items.filter({ hasText: "Task C" });
  await taskC.hover(); // Hover
  await taskC.locator(".destroy").click();

  // verify task C be deleted
  await expect(taskC).not.toBeVisible();
});
