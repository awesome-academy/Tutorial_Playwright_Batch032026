import { expect } from "@playwright/test";
import { test } from "../fixtures/login.fixture";

// Nhóm A – Kiểm tra sản phẩm
test.describe("Product Tests", () => {
  test.beforeEach(async ({ loggedInPage }) => {
    // Login
    await loggedInPage.goto("https://www.saucedemo.com/inventory.html");
  });

  test("Kiểm tra số lượng sản phẩm hiển thị trên trang chủ", async ({
    loggedInPage,
  }) => {
    const products = loggedInPage.locator(".inventory_item");

    await expect(products).toHaveCount(6);
  });

  test("Kiểm tra tên sản phẩm đầu tiên", async ({ loggedInPage }) => {
    const firstProduct = loggedInPage.locator(".inventory_item_name").first();

    await expect(firstProduct).toHaveText("Sauce Labs Backpack");
  });
});

// Nhóm B – Kiểm tra giỏ hàng

test.describe("Cart Tests", () => {
  test.beforeEach(async ({ loggedInPage }) => {
    await loggedInPage.goto("https://www.saucedemo.com/inventory.html");

    // Thêm sản phẩm đầu tiên vào giỏ
    await loggedInPage
      .locator(".inventory_item")
      .first()
      .locator("button")
      .click();
  });

  test("Kiểm tra icon giỏ hàng hiển thị số 1", async ({ loggedInPage }) => {
    const cartBadge = loggedInPage.locator(".shopping_cart_badge");

    await expect(cartBadge).toHaveText("1");
  });

  test("Kiểm tra sản phẩm trong giỏ hàng", async ({ loggedInPage }) => {
    await loggedInPage.click(".shopping_cart_link");

    const cartItem = loggedInPage.locator(".cart_item");

    await expect(cartItem).toHaveCount(1);
  });
});
