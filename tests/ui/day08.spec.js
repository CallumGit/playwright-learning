    const { test, expect } = require('@playwright/test');
    const { LoginPage } = require('../../pages/LoginPage');
    const { InventoryPage } = require('../../pages/InventoryPage');

    test("login using page object", async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.goto();
        await loginPage.login("standard_user", "secret_sauce");

        await expect(page.getByText('Products')).toBeVisible();
    });


    test("fail to login using page object", async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.goto();
        await loginPage.login("standard_user", "wrong_password");

        await loginPage.assertLoginError('do not match');
    });

    test("should use both page objects", async ({ page }) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);

        await loginPage.goto();
        await loginPage.login("standard_user", "secret_sauce");

        
        await inventoryPage.addProductToCart("Sauce Labs Backpack");
        await expect(inventoryPage.title).toBeVisible();
        await expect(inventoryPage.cartBadge).toHaveText('1');
    });


     test("should login and assert url to contain inventory", async ({ page }) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);

        
        await loginPage.goto();
        const loginTitle = await loginPage.getTitle();
        expect(loginTitle).toBe("Swag Labs");
        await loginPage.login("standard_user", "secret_sauce");

        
        const url = await inventoryPage.getUrl();
        const inventoryTitle = await inventoryPage.getTitle();
        expect(inventoryTitle).toBe("Swag Labs");
        expect(url).toContain("inventory");
    });