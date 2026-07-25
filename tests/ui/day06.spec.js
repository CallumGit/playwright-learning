const { test, expect } = require("@playwright/test");

// small helper so i don't need to repeat login 4 times
async function login(page) {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Products')).toBeVisible();
}

test("sort products by price low to high", async ({ page }) => {
    await login(page);

    const sortDown = page.locator('[data-test="product-sort-container"]');

    await sortDown.selectOption('lohi');

    const firstItemPrice = page.locator('.inventory_item_price').first();
    await expect(firstItemPrice).toHaveText('$7.99');
});


test("sort products alphabetically backwards", async ({ page }) => {
    await login(page);

    const sortDown = page.locator('[data-test="product-sort-container"]');
    await sortDown.selectOption('za');

    const firstItemName = page.locator('.inventory_item_name').first();
    await expect(firstItemName).toHaveText("Test.allTheThings() T-Shirt (Red)");
});

test("should check and assert the first checkbox", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/checkboxes');

    const firstCheckbox = page.locator('input[type="checkbox"]').first();
    await expect(firstCheckbox).not.toBeChecked();
    await firstCheckbox.check();
    await expect(firstCheckbox).toBeChecked();
})


test("should check and assert the second dropdown", async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/dropdown');

    const secondDropdown = page.locator('#dropdown').last();
    await expect(secondDropdown).toBeVisible();
    await secondDropdown.selectOption('2');
    await expect(secondDropdown).toHaveValue('2');
});