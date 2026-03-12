import { expect, test } from "@playwright/test";

test("Todo App", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc/#/");
  // add 3 task
  await page.locator(".new-todo").fill("Học Playwright");
  await page.locator(".new-todo").press("Enter");
  await page.locator(".new-todo").fill("Làm BTTH");
  await page.locator(".new-todo").press("Enter");
  await page.locator(".new-todo").fill("Báo cáo kết quả");
  await page.locator(".new-todo").press("Enter");

  //Check number of task
  await expect(page.locator(".todo-list li")).toHaveCount(3);
  //mark done task
  await page
    .getByRole("listitem")
    .filter({ hasText: "Học Playwright" })
    .getByLabel("Toggle Todo")
    .check();
  //Delete task
  await page.getByRole("button", { name: "Delete" }).click();
  // Check remain task
  await expect(page.locator(".todo-list li")).toHaveCount(2);
  //Check filter Active
  await page.getByRole("link", { name: "Active" }).click();
  const activeItems = page.locator(".todo-list li");
  await expect(activeItems).toHaveCount(2);
  // Check filter Complete
  await page.getByRole("link", { name: "Completed" }).click();
  const completedItems = page.locator(".todo-list li");
  await expect(completedItems).toHaveCount(0);
});
