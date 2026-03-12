import { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly cartItemNames: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.cartItems = page.locator('.cart_item');
    this.cartItemNames = page.locator('.inventory_item_name');

    this.checkoutButton = page.locator('#checkout');
    this.continueShoppingButton = page.locator('#continue-shopping');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/cart.html');
  }

  async openCart() {
    await this.page.click('.shopping_cart_link');
  }

  async getCartItemCount() {
    return await this.cartItems.count();
  }

  async getFirstItemName() {
    return await this.cartItemNames.first().textContent();
  }

  async checkout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }
}