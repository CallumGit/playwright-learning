const { test, expect } = require('@playwright/test');

test("navigate back and forward", async ({ page }) => {
await page.goto('/');
await expect(page).toHaveURL(/saucedemo/);

await page.getByPlaceholder('Username').fill('standard_user');
await page.getByPlaceholder('Password').fill('secret_sauce');
await page.getByRole('button', { name: 'Login' }).click();
await expect(page).toHaveURL(/inventory/);

await page.goBack();
await expect(page).toHaveURL(/saucedemo\.com\/$/);

await page.goForward();
await expect(page).toHaveURL(/inventory/);
});


test("should handle a dialog", async ({ page }) => {
await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

page.on('dialog', async dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept();
    });

    await page.getByRole('button', { name: 'Click for JS Alert' }).click();
    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
});


test("should handle and dismiss a dialog", async ({ page }) => {
await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

page.on('dialog', async dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.dismiss();
    });

    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
});



test("should handle a new tab", async ({ page, context }) => {
    await page.goto('https://the-internet.herokuapp.com/windows');

    const [newTab] = await Promise.all([
        context.waitForEvent('page'),
        page.getByRole('link', { name: 'Click here' }).click()
    ]);

    await newTab.waitForLoadState();
    await expect(newTab.locator('h3')).toHaveText('New Window');

});