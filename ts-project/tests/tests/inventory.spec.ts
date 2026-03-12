import { test, expect } from '../fixture/fixture_inventory';

test('Verify inventory page', async ({ inventoryPage }) => {
  await inventoryPage.goto();
  await expect(inventoryPage.title).toBeVisible();
});