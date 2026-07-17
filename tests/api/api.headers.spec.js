const { test, expect } = require('@playwright/test');
const {createAuthHeaders} = require('../../utils/authHelper');

test("should send custom headers", async ({ request }) => {

    const response = await request.get(
        "https://jsonplaceholder.typicode.com/users",
        {
            headers: {
                "x-test-header": "playwright-course",
                "x-api-version": "1"
            }
        }
    );

    expect(response.status()).toBe(200);

});

test("should receive response headers", async ({ request }) => {
    const response = await request.get (
        "https://jsonplaceholder.typicode.com/users"
    );

    const headers = response.headers();

    expect(headers["content-type"]).toContain("application/json");

});

test("should send authorization header", async ({ request }) => {
    const headers = createAuthHeaders("fake-token-123");

    const response = await request.get(
        "https://jsonplaceholder.typicode.com/users",
        {
            headers
        }
    );

    expect(response.status()).toBe(200);
});

test("should include content-type header", async ({ request }) => {
    const headers = createAuthHeaders("fake-token-123");

    const response = await request.get(
        `https://jsonplaceholder.typicode.com/users`,
        {
            headers
        }
    );

    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/json");
    expect(response.headers()["server"]).toBeTruthy();
});