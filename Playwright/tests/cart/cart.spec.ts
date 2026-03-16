import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../pages/inventoryPage';
import { LoginPage } from '../../pages/loginPage';

test('Verify cart badge updates when adding products', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await inventoryPage.addFirstProduct();
  await expect(inventoryPage.cartBadge()).toHaveText('1');

  await inventoryPage.addSecondProduct();
  await expect(inventoryPage.cartBadge()).toHaveText('2');

})