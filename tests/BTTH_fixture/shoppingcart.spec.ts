import { expect } from "@playwright/test";
import { test } from "../fixtures/login.fixture";

test.describe("Check shopping cart", () => {
  test("Thêm 1 sản phẩm vào giỏ hàng", async ({ loggedInPage }) => {
    // Thêm 1 sản phẩm và check số lượng ở giỏ hàng
    await loggedInPage
      .locator('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click();
    const cartBadge = loggedInPage.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText("1");
  });

  test("Thêm sản phẩm và check hiển thị sản phẩm trong giỏ hàng", async ({
    loggedInPage,
  }) => {
    // 1. Click thêm sản phẩm và click vào icon giỏ hàng để chuyển màn hình
    await loggedInPage
      .locator('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click();
    await loggedInPage.locator('[data-test="shopping-cart-link"]').click();

    // 2. Kiểm tra đã sang trang cart.html
    await expect(loggedInPage).toHaveURL(/.*cart.html/);

    // 3. Kiểm tra thông tin sản phẩm trong giỏ
    await expect(
      loggedInPage.locator('[data-test="inventory-item-name"]'),
    ).toHaveText("Sauce Labs Backpack");
    await expect(
      loggedInPage.locator('[data-test="item-quantity"]'),
    ).toHaveText("1");
  });
});
