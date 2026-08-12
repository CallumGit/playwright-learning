const { expect } = require('@playwright/test');

class BasePage {
    constructor(page) {
        this.page = page;
    }

    async goto(path = '/') {
        await this.page.goto(path);
    }

    async getUrl() {
        return this.page.url();
    }

    async getTitle() {
    return this.page.title();
    }
}

module.exports = { BasePage };