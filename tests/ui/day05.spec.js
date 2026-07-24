const { test, expect } = require("@playwright/test");

test("shows error when password is wrong", async ({ page }) => {
    await page.goto('/');

    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("wrong_password");
    await page.getByRole("button", { name: "Login" }).click();

    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await expect(error).toContainText("Username and password do not match");
});



test("shows error when username is blank", async ({ page }) => {
    await page.goto('/');

    await page.getByPlaceholder("Username").fill("");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", { name: "Login" }).click();

    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await expect(error).toContainText("Username is required");
});


test("shows error when user has access denied", async ({ page }) => {
    await page.goto('/');

    await page.getByPlaceholder("Username").fill("locked_out_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", { name: "Login" }).click();

    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await expect(error).toContainText("locked out.");
});


test("should complete checkout process", async ({ page }) => {
    await page.goto('/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();    

    await expect(page.getByText('Products')).toBeVisible();
     // Scope to the Backpack's card, THEN click its button
    const backpackCard = page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Backpack' });

    await backpackCard.getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    await expect(page.locator('.shopping_cart_link')).toBeVisible();
    await page.locator('.shopping_cart_link').click();

    await page.getByRole('button', { name: 'checkout' }).click();
    
    await page.getByPlaceholder('First Name').fill('Mark');
    await page.getByPlaceholder('Last Name').fill('Callum');
    await page.getByPlaceholder('Zip/Postal Code').fill('12345');
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.getByText('Checkout: Overview')).toBeVisible();

});