import { test as base, Page } from "@playwright/test";

// Định nghĩa interface cho các fixture
interface OrangeFixtures {
  loggedInPage: Page;
}

export const test = base.extend<OrangeFixtures>({
  loggedInPage: async ({ browser }, use) => {
    //Tạo context mới và nạp session từ file user.json( user.json dùng từ bài practice trên slack)
    const context = await browser.newContext({
      storageState: "./playwright/.auth/user.json",
    });

    //Tạo page mới từ context đã có session
    const page = await context.newPage();

    //Đi tới trang chủ-Inventory
    await page.goto("https://www.saucedemo.com/inventory.html");

    //Trả về page cho tests sử dụng
    await use(page);

    // Đóng context sau khi test kết thúc
    await context.close();
  },
});
