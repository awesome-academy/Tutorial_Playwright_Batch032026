import { test, expect } from '@playwright/test';

test.describe('Wikipedia Search', () => {

  // Test case 1
  test('Search Vietnam and verify URL', async ({ page }) => {

    await page.goto('https://www.wikipedia.org/');
    await page.fill('#searchInput', 'Vietnam');
    await page.keyboard.press('Enter');

    await expect(page).toHaveURL(/Vietnam/);

  });

  // Test case 2
  test('Search Vietnam and verify article heading', async ({ page }) => {

    await page.goto('https://www.wikipedia.org/');
    await page.fill('#searchInput', 'Vietnam');
    await page.keyboard.press('Enter');

    await expect(page.locator('#firstHeading')).toContainText('Vietnam');

  });

});