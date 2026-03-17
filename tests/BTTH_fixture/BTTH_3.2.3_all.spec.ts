import { expect } from "@playwright/test";
import { test as orangeTest } from "../fixtures/login.fixture";

orangeTest.describe("Hook order practice", () => {
  orangeTest.beforeAll(async () => {
    console.log("Bắt đầu chạy nhóm test");
  });

  orangeTest.beforeEach(async ({ loggedInPage }) => {
    // Login
    await loggedInPage.goto("https://www.saucedemo.com/inventory.html");
  });

  orangeTest.afterEach(async ({ loggedInPage }, testInfo) => {
    // Chụp screenshot nếu test fail
    if (testInfo.status !== testInfo.expectedStatus) {
      await loggedInPage.screenshot({
        path: `screenshots/${testInfo.title}.png`,
        fullPage: true,
      });
    }
  });

  orangeTest.afterAll(async () => {
    console.log("Kết thúc nhóm test");
  });

  // Test 1 (pass)
  orangeTest("Kiểm tra URL inventory", async ({ loggedInPage }) => {
    await expect(loggedInPage).toHaveURL(/inventory/);
  });

  // Test 2 (fail)
  orangeTest("Kiểm tra sai số lượng sản phẩm", async ({ loggedInPage }) => {
    const products = loggedInPage.locator(".inventory_item");

    // Thực tế có 6 sản phẩm
    await expect(products).toHaveCount(5);
  });
});
