import { Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  cartBadge() {
    return this.page.locator('.shopping_cart_badge');
  }

  async addFirstProduct() {
    await this.page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  }

  async addSecondProduct() {
    await this.page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
  }

  async openMenu() {
    await this.page.click('#react-burger-menu-btn');
  }

  async logout() {
    await this.page.click('#logout_sidebar_link');
  }
}