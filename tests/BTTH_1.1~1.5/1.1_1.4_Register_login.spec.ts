import { expect, test } from "@playwright/test";

test("Verify Register form UI-> Register -> check register -> Login success", async ({
  page,
}) => {
  //Verify form UI
  // Open form register
  await page.goto("https://buggy.justtestit.org/register");
  // Check form's title
  await expect(
    page.locator("text=Register with Buggy Cars Rating"),
  ).toBeVisible();
  // Check initial display
  await expect(page.locator("#username")).toBeVisible(); // Username
  await expect(page.locator("#firstName")).toBeVisible(); // First Name
  await expect(page.locator("#lastName")).toBeVisible(); // Last Name
  await expect(page.locator("#password")).toBeVisible(); // Password
  await expect(page.locator("#confirmPassword")).toBeVisible(); // Confirm Password

  //Register
  // username = user+timestamp -> unique
  const username = `user_${Date.now()}`;
  const password = "Aa@123456";
  // input form
  await page.fill("#username", username);
  await page.fill("#firstName", "Thao");
  await page.fill("#lastName", "HP");
  await page.fill("#password", password);
  await page.fill("#confirmPassword", password);
  await page.getByRole("button", { name: "Register" }).click();
  // verify register success
  await expect(page.locator(".result.alert.alert-success")).toBeVisible();

  //Login success
  await page.goto("https://buggy.justtestit.org/register");
  await page.getByPlaceholder("Login").fill(username);
  await page.locator('input[type="password"]').first().fill(password);
  await page.getByRole("button", { name: "Login" }).click();
  // Verify login success => display text logout ( do đoạn này hay bị timeout nên e dùng waitfor)
  const logoutButton = page.getByText("Logout");
  await logoutButton.waitFor({ state: "visible" });
  await expect(logoutButton).toBeVisible();
});
