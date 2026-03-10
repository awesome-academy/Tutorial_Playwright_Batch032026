import { expect, test } from "@playwright/test";

test("login then logout", async ({ page }) => {
  // open url
  await page.goto("https://www.saucedemo.com/");

  // Login
  await page.locator("#user-name").fill("standard_user");
  await page.locator("#password").fill("secret_sauce");
  await page.locator("#login-button").click();

  // Open humburger menu
  await page.click("#react-burger-menu-btn");

  // Click Logout
  await page.click("#logout_sidebar_link");

  // redirect login page
  await expect(page).toHaveURL("https://www.saucedemo.com/");
});
