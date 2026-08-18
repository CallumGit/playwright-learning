const { test, expect } = require('@playwright/test');
const { InventoryPage } = require('../../pages/InventoryPage');

test("add product - already logged in using storage state", async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await page.goto('/inventory.html');
    await expect(inventoryPage.title).toBeVisible();
    await inventoryPage.addProductToCart("Sauce Labs Backpack");
    await expect(inventoryPage.cartBadge).toHaveText('1');
});

test("sort products by price low to high - already logged in using storage state", async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    
    await page.goto('/inventory.html');
    await expect(inventoryPage.title).toBeVisible();
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
    await expect(page.locator('.inventory_item_price').first()).toHaveText('$7.99');
});