import { expect } from "@playwright/test";
import { test } from "../fixtures/login.fixture";

test.beforeEach(async ({ loggedInPage }) => {
  // sử dụng login.fixture ở BTTH 3.1
  await loggedInPage.goto("https://www.saucedemo.com/inventory.html");
});

test.afterEach(async ({ loggedInPage }, testInfo) => {
  // Chụp screenshot nếu test fail
  if (testInfo.status !== testInfo.expectedStatus) {
    await loggedInPage.screenshot({
      path: `screenshots/${testInfo.title}.png`,
      fullPage: true,
    });
  }

  // Logout
  await loggedInPage.click("#react-burger-menu-btn");
  await loggedInPage.click("#logout_sidebar_link");
});

test("Test 1: Kiểm tra URL sau khi login chứa /inventory", async ({
  loggedInPage,
}) => {
  await expect(loggedInPage).toHaveURL(/inventory/);
});

test("Test 2: Kiểm tra sản phẩm đầu tiên hiển thị đúng tên", async ({
  loggedInPage,
}) => {
  const firstProduct = loggedInPage.locator(".inventory_item_name").first();

  await expect(firstProduct).toHaveText("Sauce Labs Backpack");
});
