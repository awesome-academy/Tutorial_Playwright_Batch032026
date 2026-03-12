import { test, expect } from '@playwright/test';

test.describe('Register Page', () => {

  test('User can register successfully', async ({ page }) => {

    await page.goto('https://material.playwrightvn.com/01-xpath-register-page.html');

    const username = 'automation_user' + Date.now();

    // Locators
    const usernameInput = page.locator('#username');
    const emailInput = page.locator('#email');
    const maleRadio = page.locator('//input[@value="male"]');
    const readingCheckbox = page.locator('//input[@value="reading"]');
    const travelCheckbox = page.locator('//input[@value="traveling"]');
    const interestDropdown = page.locator('#interests');
    const countryDropdown = page.locator('#country');
    const dobInput = page.locator('#dob');

    // Add favorite color input (optional)
    const favoriteColorInput = page.locator('#favcolor');

    const registerBtn = page.locator('text=Register');
    const userTable = page.locator('table');

    // Fill form
    await usernameInput.fill(username);
    await emailInput.fill(`${username}@gmail.com`);

    await maleRadio.check();

    await readingCheckbox.check();
    await travelCheckbox.check();

    await interestDropdown.selectOption('music');
    await countryDropdown.selectOption('canada');

    await dobInput.fill('1999-05-10');

    await favoriteColorInput.fill('#d093ec');

    await expect(maleRadio).toBeChecked();
    await expect(readingCheckbox).toBeChecked();
    await expect(travelCheckbox).toBeChecked();
    await expect(favoriteColorInput).toHaveValue('#d093ec');

    // Submit form
    await registerBtn.click();

    // Verify user in table result
    await expect(userTable).toContainText(username);

  });

});