import { test as base, Page } from '@playwright/test';

// Define interface cho fixture
interface LoginFixtures {
  loggedInPage: Page;
}

// Tạo fixture "loggedInPage"
// Extend base test với custom fixture
export const test = base.extend<LoginFixtures>({
  loggedInPage: async ({ page }, use) => {

  // Vì đã có storageState (auth.json), nên chỉ cần điều hướng thẳng đến trang inventory
    await page.goto('https://www.saucedemo.com/inventory.html');

    // Đảm bảo trang đã load xong các item
    await page.waitForSelector('.inventory_list');

    // Pass page đã login cho test,Trả về page đã login
    await use(page);

    // Teardown (nếu cần): logout
    // await page.getByRole('link', { name: 'Logout' }).click();
  },
});