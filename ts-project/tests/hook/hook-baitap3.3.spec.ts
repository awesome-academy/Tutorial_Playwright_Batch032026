import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/cart-page';
import { InventoryPage } from '../pages/inventory-product-page';
import { LoginPage } from '../pages/login-page';

test.describe('BTTH Hook beforeAll, beforeEach, afterEach, afterAll', () => {

  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeAll(async () => {
    console.log('🔹 beforeAll: Bắt đầu chạy nhóm test');
  });


  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    // Mở cart
    await inventoryPage.shoppingCartLink.click();

  });


  test.afterEach(async ({ page }, testInfo) => {
    console.log('🔸 afterEach: Kiểm tra test fail để chụp screenshot');

    if (testInfo.status !== testInfo.expectedStatus) {
      console.log('❗ Test fail → chụp screenshot');
      await page.screenshot({
        path: `screenshots/${testInfo.title}.png`,
        fullPage: true
      });

    }

  });


  test.afterAll(async () => {
    console.log('🔹 afterAll: Kết thúc nhóm test');
  });


  // Test 1
  test('Test 1: sau khi login hệ thống phải chuyển hướng đến trang Cart', async ({ page }) => {
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
    await expect(page).toHaveTitle('Swag Labs');

  });


  // Test 2
  test('Test 2: Sau khi click Continue Shopping phải quay về Inventory', async ({ page }) => {
    await cartPage.continueShoppingButton.click();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  });

  // Test 3
  test('Test 3:Khi click nút “Checkout” trong trang Cart-> chuyển sang trang Checkout', async ({ page }) => {
    await cartPage.checkoutButton.click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
  });

  // Test 4 (cố tình FAIL)
  test('Test 4: Cố tình fail để test screenshot', async ({ page }) => {
    await cartPage.continueShoppingButton.click();
    const firstProduct = page.locator('.inventory_item_name').first();
    // Cố tình sai
    await expect(firstProduct).toHaveText('Wrong Product Name');

  });

});