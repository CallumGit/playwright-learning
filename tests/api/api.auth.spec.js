const { test, expect } = require('@playwright/test');

const { createAuthHeaders } = require('../../utils/authHelper');

const { validateSuccessfulResponse } = require('../../utils/responseValidators');
const { patchUser } = require('../../services/users.service');

test("should send authenticated request", async ({ request }) => {

    const headers = createAuthHeaders(
        "fake-token-123"
    );

    const response = await request.get(
        "https://jsonplaceholder.typicode.com/users",
        {
            headers
        }
    );

    validateSuccessfulResponse(response, 200);
});

test("should generate authorization header", async () => {

    const headers = createAuthHeaders(
        "my-secret-token"
    );

    expect(headers.Authorization).toBe("Bearer my-secret-token");
});

test("should include content-type header", async () => {
    const headers = createAuthHeaders(
        "token123"
    );

    expect(headers["Content-Type"]).toBe('application/json');
});


test("should create authenticated request", async ({ request }) => {

    const headers = createAuthHeaders(
        "secure-token"
    );

    const response = await request.post(
        "https://jsonplaceholder.typicode.com/users",
        {
            headers,
            data: {
                name: "Authenticated User"
            }
        }
    );

    validateSuccessfulResponse(response, 201);
});


test("should send authenticated PATCH request", async ({ request }) => {

    const headers = createAuthHeaders(
        "patch-token-456"
    );

    const response = await patchUser(
        request,
        1,
        {
            username: "patched-user"
            },
        headers
    );

    validateSuccessfulResponse(response, 200);

    const body = await response.json();

    expect(body.username).toBe("patched-user");
});