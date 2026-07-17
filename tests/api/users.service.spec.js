const { test, expect }
    = require('@playwright/test');

const { createTestUser, patchTestUser } = require('../../utils/testHelpers');

const {
    getUsers,
    patchUser
} = require('../../services/users.service');

const {
    validateSuccessfulResponse
} = require('../../utils/responseValidators');


test("should get users using service", async ({ request }) => {

    const response = await getUsers(request);

    validateSuccessfulResponse(response);

    const body = await response.json();

    expect(Array.isArray(body)).toBe(true);
});


test("should create user using service", async ({ request }) => {

    const {
        newUser,
        createdUser,
        response
    } = await createTestUser(request);

    validateSuccessfulResponse(response, 201);

    

    expect(createdUser.name).toBe(newUser.name);
    expect(createdUser.email).toBe(newUser.email);
});

test("should patch user using service", async ({ request }) => {
    const {
        createdUser
    } = await createTestUser(request);

    const patchData = {
        name: "Updated Name"
    };

    const { response, patchedUser } = await patchTestUser(
        request,
        createdUser.id,
        patchData
    );

    validateSuccessfulResponse(response, 200);

    expect(patchedUser.name).toBe(patchData.name);
});

