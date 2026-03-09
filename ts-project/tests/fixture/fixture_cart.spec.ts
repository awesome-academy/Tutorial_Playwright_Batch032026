import { expect } from '@playwright/test';
import { test } from './fixture_inventory';
import { CartPage } from '../pages/cart-page';

test.describe('Cart Functionality', () => {

  test.beforeEach(async ({ inventoryPage }) => {
    // Go to inventory
    await inventoryPage.goto();
    // Add product
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
  });

  test('should add item to cart and verify badge', async ({ inventoryPage }) => {
    await expect(inventoryPage.shoppingCartBadge).toHaveText('1');
  });

  test('should redirect to cart and verify item details', async ({ inventoryPage }) => {

    await inventoryPage.shoppingCartLink.click();

    const cartPage = new CartPage(inventoryPage.page);

    await expect(
      cartPage.cartItems.first().locator('.inventory_item_name')
    ).toHaveText('Sauce Labs Backpack');

  });

});