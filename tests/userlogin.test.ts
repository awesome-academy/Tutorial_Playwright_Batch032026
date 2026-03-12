import { expect, test } from "@playwright/test";

test("login success, Welcome!", async ({ page }) => {
  //Open url
  await page.goto("https://demowebshop.tricentis.com/login");

  // input data
  await page.fill("#Email", "hoang.phuong.thao@sun-asterisk.com");
  await page.fill("#Password", "Aa@123456");

  // Click login
  await page.click('input[type="submit"]');

  //Verify login success
  await expect(page.locator(".account")).toBeVisible();
});
