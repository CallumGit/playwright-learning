const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../../pages/LoginPage");
const { InventoryPage } = require("../../pages/InventoryPage");

test("shows error when password is wrong", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login("standard_user", "wrong_password");
    await loginPage.assertLoginError("do not match"); 
});



test("shows error when username is blank", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login("", "secret_sauce");
    await loginPage.assertLoginError("Username is required");
});


test("shows error when user has access denied", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login("locked_out_user", "secret_sauce");
    await loginPage.assertLoginError("locked out.");
});


test("should complete checkout process", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login("standard_user", "secret_sauce");


    await expect(inventoryPage.title).toBeVisible();
    await inventoryPage.addProductToCart("Sauce Labs Backpack");
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await page.locator('.shopping_cart_link').click();

    await page.getByRole('button', { name: 'checkout' }).click();
    
    await page.getByPlaceholder('First Name').fill('Mark');
    await page.getByPlaceholder('Last Name').fill('Callum');
    await page.getByPlaceholder('Zip/Postal Code').fill('12345');
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.getByText('Checkout: Overview')).toBeVisible();

});