import { expect, test } from "@playwright/test";

test("Login failed!", async ({ page }) => {
  // open url
  await page.goto("https://www.saucedemo.com");

  // Case 1:Incorrect password
  // input data login
  await page.locator("#user-name").fill("standard_user");
  await page.locator("#password").fill("123456");
  // login
  await page.locator("#login-button").click();
  // Verify
  await expect(page).toHaveURL("https://www.saucedemo.com/");
  // Page Products
  await expect(page.locator('[data-test="error"]')).toHaveText(
    "Epic sadface: Username and password do not match any user in this service",
  );

  //Case 2: user name = blank
  // input data login
  await page.locator("#user-name").fill("");
  await page.locator("#password").fill("secret_sauce");
  // login
  await page.locator("#login-button").click();
  // Verify
  await expect(page).toHaveURL("https://www.saucedemo.com/");
  // Page Products
  await expect(page.locator('[data-test="error"]')).toContainText(
    "Epic sadface: Username is required",
  );

  //Case 3: user locked out
  // input data login
  await page.locator("#user-name").fill("locked_out_user");
  await page.locator("#password").fill("secret_sauce");
  // login
  await page.locator("#login-button").click();
  // Verify
  await expect(page).toHaveURL("https://www.saucedemo.com/");
  // Page Products
  await expect(page.locator('[data-test="error"]')).toHaveText(
    "Epic sadface: Sorry, this user has been locked out.",
  );
});
