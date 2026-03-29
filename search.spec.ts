import { test, expect } from '@playwright/test';

test('Search on W3Schools', async ({ page }) => {
    // 1. Truy cập website
    await page.goto('https://www.w3schools.com/');

    // 2. Nhập nội dung tìm kiếm
    await page.fill('#tnb-google-search-input', 'HTML');

    // 3. Nhấn Enter
    await page.keyboard.press('Enter');

    // 4. Verify (check có kết quả hoặc URL thay đổi)
    await expect(page).toHaveURL(/html/);
});