const { test, expect } = require('@playwright/test');

const {
    createAndDeleteUser,
    createAndPatchUser
} = require('../../utils/testHelpers');

const {
    deleteUser
} = require('../../services/users.service');

const {
    validateSuccessfulResponse
} = require('../../utils/responseValidators');

test("should create and delete user", async ({ request }) => {

    const {
        response,
        createdUser
    } = await createAndDeleteUser(
        request
    );

    validateSuccessfulResponse(
        response,
         200
    );

    console.log(
        `Deleted user ${createdUser.id}`
    );
});

test("should create, patch and delete user", async ({ request }) => {
    
    const patchData = {
        name: "Updated User"
    };
    
    const {
        response: patchResponse,
        createdUser,
        patchedUser
    } = await createAndPatchUser(
        request,
        patchData
    );

    validateSuccessfulResponse(
        patchResponse,
        200
    );

    expect(patchedUser.name).toBe(patchData.name);

    const  deleteResponse = await deleteUser(
        request,
        createdUser.id
    );

    validateSuccessfulResponse(
        deleteResponse,
        200
    );
});