const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class InventoryPage extends BasePage {
    constructor(page) {
        super(page);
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