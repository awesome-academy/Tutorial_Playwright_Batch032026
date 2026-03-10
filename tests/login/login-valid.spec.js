import { expect, test } from "@playwright/test";

test("Login valid", async ({ page }) => {
  // open url
  await page.goto("https://www.saucedemo.com");

  // input data login
  await page.fill("#user-name", "standard_user");
  await page.fill("#password", "secret_sauce");
  // login
  await page.click("#login-button");

  // Verify
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  // Page Products
  await expect(page.locator(".title")).toHaveText("Products");
});
