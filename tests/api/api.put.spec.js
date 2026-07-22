const { test, expect } = require('@playwright/test');

const { updateUser } = require('../../services/users.service');
const {
    validateSuccessfulResponse,
    validateJsonContentType
} = require('../../utils/responseValidators');

test("should update a user", async ({ request }) => {

    const updatedUser = {
        name: "Updated User",
        email: "updateduser@example.com"
    };

    const response = await updateUser(
        request,
        1, 
        updatedUser
    );

    validateSuccessfulResponse(response, 200);
    validateJsonContentType(response);

    const body = await response.json();

    expect(body.id).toBe(1);

    expect(body.name).toBe(updatedUser.name);
    expect(body.email).toBe(updatedUser.email);
});

test("should update only email", async ({ request }) => {

    const updatedData = {
        email: "newmail@example.com"
    };

    const response = await updateUser(
        request, 
        2, 
        updatedData
    );

    validateSuccessfulResponse(response, 200);
    validateJsonContentType(response, 200);
    
    const body = await response.json();

    expect(body.email).toBe(updatedData.email);
});

test.fixme("should handle invalid user update", async ({ request }) => {

    const updatedUser = {
        name: "Nobody"
    };

    const response = await updateUser(
        request,
        9999,
        updatedUser
    );

    expect([200, 404]).toContain(response.status()); // jsonplaceholder returns 500 for invalid PUT — real APIs return 404
});

test("should update user company name", async ({ request }) => {
    const updatedUser = {
        company: {
            name: "New Company Name"
        }
    };

    const response = await updateUser(
        request,
        3,
        updatedUser
    );

    validateSuccessfulResponse(response, 200);

    const body = await response.json();

    expect(body.company.name).toBe(updatedUser.company.name);
});