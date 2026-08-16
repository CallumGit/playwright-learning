const { test, expect } = require("../../fixtures/ui.fixture");
const { InventoryPage } = require("../../pages/InventoryPage");

test("add product - already logged in using fixture", async ({ loggedInPage }) => {
    const inventoryPage = new InventoryPage(loggedInPage);

    await expect(inventoryPage.title).toBeVisible();
    await inventoryPage.addProductToCart("Sauce Labs Backpack");
    await expect(inventoryPage.cartBadge).toHaveText('1');
});


test("sort products by price low to high - already logged in using fixture", async ({ loggedInPage }) => {
    const inventoryPage = new InventoryPage(loggedInPage);

    await expect(inventoryPage.title).toBeVisible();
    await loggedInPage.locator('[data-test="product-sort-container"]').selectOption('lohi');
    await expect(loggedInPage.locator('.inventory_item_price').first()).toHaveText('$7.99');
});


test("cart already has product via fixture", async ({ cartWithProduct }) => {
    const inventoryPage = new InventoryPage(cartWithProduct);

    await expect(inventoryPage.cartBadge).toHaveText('1');
});