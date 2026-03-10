import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { InventoryPage } from '../pages/inventory-product-page';
import { CartPage } from '../pages/cart-page';

test.describe('SauceDemo Tests', () => {

  // Nhóm A – Kiểm tra sản phẩm
  test.describe('Nhóm A – Product Inventory', () => {

    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;

    test.beforeEach(async ({ page }) => {

      loginPage = new LoginPage(page);
      inventoryPage = new InventoryPage(page);

      await loginPage.goto();
      await loginPage.login('standard_user', 'secret_sauce');

      // Chuyển tới inventory
      await page.goto('https://www.saucedemo.com/inventory.html');

    });

    test('Test 1: Kiểm tra số lượng sản phẩm', async ({ page }) => {
      const products = page.locator('.inventory_item');
      await expect(products).toHaveCount(6);

    });

    test('Test 2: Kiểm tra tên sản phẩm đầu tiên', async ({ page }) => {
      const firstProduct = page.locator('.inventory_item_name').first();
      await expect(firstProduct).toHaveText('Sauce Labs Backpack');

    });

  });


  // Nhóm B – Kiểm tra giỏ hàng

  test.describe('Nhóm B – Cart Tests', () => {

    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;
    let cartPage: CartPage;

    test.beforeEach(async ({ page }) => {

      loginPage = new LoginPage(page);
      inventoryPage = new InventoryPage(page);
      cartPage = new CartPage(page);

      await loginPage.goto();
      await loginPage.login('standard_user', 'secret_sauce');

      // Thêm 1 sản phẩm vào giỏ
      await inventoryPage.addItemToCartByName('Sauce Labs Backpack');

    });

    test('Test 1: Kiểm tra badge giỏ hàng', async ({ page }) => {
      const cartBadge = page.locator('.shopping_cart_badge');
      await expect(cartBadge).toHaveText('1');

    });

    test('Test 2: Kiểm tra sản phẩm trong giỏ', async () => {
      await cartPage.openCart();
      const firstItem = cartPage.cartItemNames.first();
      await expect(firstItem).toHaveText('Sauce Labs Backpack');

    });

  });

});