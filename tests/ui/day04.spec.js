const { test, expect } = require("@playwright/test");

test('auto-waiting just works', async ({ page }) => {
    await page.goto('/'); // uses baseURL from the ui project

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    // This assertion AUTO-WAITS. After clicking login, the page navigates
  // and renders. We don't sleep — Playwright waits for this to be true.

    await expect(page.getByText('Products')).toBeVisible();
});

test("should login, add backpack and assert backpack is in cart", async ({ page }) => {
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
});



test("WRONG WAY - reads value too early", async ({ page }) => {
    await page.goto('/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();    

    await expect(page.getByText('Products')).toBeVisible();
     // Scope to the Backpack's card, THEN click its button
    const backpackCard = page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Backpack' });

    await backpackCard.getByRole('button', { name: 'Add to cart' }).click();
    const text = await page.locator('.shopping_cart_badge').textContent();
        expect(text).toBe('1');
});


test("slow user - auto-waiting still works", async ({ page }) => {
    await page.goto('/');

    await page.getByPlaceholder('Username').fill('performance_glitch_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();    

    await expect(page.getByText('Products')).toBeVisible();
     // Scope to the Backpack's card, THEN click its button
    const backpackCard = page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Backpack' });

    await backpackCard.getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});