const { expect } = require('@playwright/test');

class InventoryPage {
    constructor(page) {
        this.page = page;
        this.title = page.getByText('Products');
        this.cartBadge = page.locator('.shopping_cart_badge');
    }

    async addProductToCart(productName) {
        const card = this.page.locator('.inventory_item')
        .filter ({ hasText: productName });
        await card.getByRole('button', { name: 'Add to cart' }).click(); 
    }
}

module.exports = { InventoryPage };