const { test, expect } = require('@playwright/test');

const {
    validateSuccessfulResponse,
    validateJsonContentType
} = require('../../utils/responseValidators');
const { patchUser } = require('../../services/users.service');


test("should partially patch user email", async ({ request }) => {
    const patchData = {
        email: "patched@example.com"
    };

    const response = await patchUser(
        request,
        1, 
        patchData
    );

    validateSuccessfulResponse(response, 200);
    validateJsonContentType(response);

    const body = await response.json();

    expect(body.email).toBe(patchData.email);
});

test("should patch multiple user fields", async ({ request }) => {
    const patchData = {
        name: "Patched Name",
        email: "patcheduser@example.com"
    };

    const response = await patchUser(
        request,
        2,
        patchData
    );

    validateSuccessfulResponse(response, 200);

    const body = await response.json();

    expect(body.name).toBe(patchData.name);
    expect(body.email).toBe(patchData.email);
});


test("should patch company name", async ({ request }) => {
    const patchData = {
        company: {
            name: "Patched Company"
        }
    };

    const response = await patchUser(
        request,
        3,
        patchData
    );

    validateSuccessfulResponse(response, 200);

    const body = await response.json();

    expect(body.company.name).toBe(patchData.company.name);
});

test("should handle patch for invalid user", async ({ request }) => {
    const patchData = {
        email: "nonexistent@example.com"
    };

    const response = await patchUser(
        request,
        9999,
        patchData
    );

    expect([200, 404]).toContain(response.status());
});


test("should patch username", async ({ request }) => {
    const patchData = {
        username: "patchedusername"
    };

    const response = await patchUser(
        request,
        4, 
        patchData
    );

    validateSuccessfulResponse(response, 200);

    const body = await response.json();

    expect(body.username).toBe(patchData.username);
});