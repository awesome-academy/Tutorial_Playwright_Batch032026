import { expect, test } from "@playwright/test";

test("register playwright", async ({ page }) => {
  // open url
  await page.goto(
    "https://material.playwrightvn.com/01-xpath-register-page.html",
  );

  // input form
  await page.locator("#username").fill("thaohp");
  await page.locator("#email").fill("hoang.phuong.thao@sun-asterisk.com");

  // Gender (radio button)
  await page.locator('input[type="radio"][value="female"]').check();

  // Hobbies (checkbox)
  await page.locator('input[type="checkbox"][value="Reading"]').check();
  //await page.locator('input[type="checkbox"][value="Traveling"]').check();
  await page.locator('input[type="checkbox"][value="Cooking"]').check();

  // Interested (dropdown)
  await page.selectOption("#interests", "Technology");

  // Country (dropdown)
  await page.selectOption("#country", "Canada");

  // Date of Birth
  await page.locator("#dob").fill("1996-09-26");

  // Submit form
  await page.locator("#register").click();

  // Verify radio Gender
  await expect(page.locator('input[value="female"]')).toBeChecked();

  //Verify checkbox Hobbies
  await expect(page.locator('input[value="Reading"]')).toBeChecked();
  await expect(page.locator('input[value="Cooking"]')).toBeChecked();

  // Verify user display on the table
  const newUser = page.locator("table >> text=thaohp");

  await expect(newUser).toBeVisible();
});
