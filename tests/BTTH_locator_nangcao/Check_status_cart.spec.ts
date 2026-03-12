import { expect, test } from "@playwright/test";

test("add products to cart and verify cart badge", async ({ page }) => {
  // open url
  await page.goto("https://www.saucedemo.com/");

  // login
  await page.locator("#user-name").fill("standard_user");
  await page.locator("#password").fill("secret_sauce");
  await page.locator("#login-button").click();

  // add to cart 1
  await page.locator("#add-to-cart-sauce-labs-backpack").click();

  // Verify cart badge =1
  const cartBadge = page.locator(".shopping_cart_badge");
  await expect(cartBadge).toHaveText("1");

  // add to cart 2
  await page.locator("#add-to-cart-sauce-labs-bolt-t-shirt").click();

  // Verify cart badge = 2
  await expect(cartBadge).toHaveText("2");
});
