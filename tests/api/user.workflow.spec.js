const { test, expect } = require('@playwright/test');

const { createAndPatchUser, createPatchAndDeleteUser } = require('../../utils/testHelpers');

const { validateSuccessfulResponse } = require('../../utils/responseValidators');

test("should create and patch user", async ({ request }) => {

    const patchData = {
        name: "Patched User"
};

    const {
        response, 
        patchedUser
    } = await createAndPatchUser(
        request,
        patchData
    );

    validateSuccessfulResponse(response, 200);

    expect(patchedUser.name).toBe(patchData.name);

});

test("should create and patch email of user", async ({ request }) => {

    const patchData = {
        email: "patcheduser@example.com"
    };

    const {
        response, 
        patchedUser
    } = await createAndPatchUser(
        request, 
        patchData
    );

    validateSuccessfulResponse(response, 200);

    expect(patchedUser.email).toBe(patchData.email);
});


test("should create, patch and delete user", async ({ request }) => {

    const patchData = {
        name: "Workflow User"
    };

    const {
        patchedUser,
        patchResponse,
        deleteResponse
    } = await createPatchAndDeleteUser(
        request,
        patchData
    );

    validateSuccessfulResponse(patchResponse, 200);
    validateSuccessfulResponse(deleteResponse, 200);

    expect(patchedUser.name).toBe(patchData.name);

});

test("should create, patch email and delete user", async ({ request }) => {

    const patchData = {
        email: "workflow@example.com"
    };

    const {
        patchResponse,
        patchedUser,
        deleteResponse
    } = await createPatchAndDeleteUser(
        request,
        patchData
    );

    validateSuccessfulResponse(patchResponse, 200);
    validateSuccessfulResponse(deleteResponse, 200);

    expect(patchedUser.email).toBe(patchData.email);
});