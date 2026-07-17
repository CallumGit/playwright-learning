const { test, expect } = require('@playwright/test');

const {
    getUsers,
    createUser,
    patchUser,
    deleteUser
} = require('../../services/users.service');

const {
    validateSuccessfulResponse
} = require('../../utils/responseValidators');

const {
    generateUser
} = require('../../utils/dataFactory');


test.describe("User Retrieval", () => {


    test("should get users", async ({ request }) => {

        const response = await getUsers(request);

        const body = await response.json();

        validateSuccessfulResponse(response);

        expect(Array.isArray(body)).toBe(true);
    })
});


test.describe("User Creation", () => {

    test("should create user", async ({ request }) => {

        const newUser = generateUser();

        const response = await createUser(
            request,
            newUser
        );

        validateSuccessfulResponse(response, 201);

        const body = await response.json();

        expect(body.name).toBe(newUser.name);
        expect(body.email).toBe(newUser.email);
    });
});

test.describe("User Updates", () => {

    test("should patch user", async ({ request }) => {

        const newUser = generateUser();

        const createResponse = await createUser(
            request,
            newUser
        );

        const createdUser = await createResponse.json();

        const patchData = {
            name: "Updated Name"
        };

        const patchResponse = await patchUser(
            request,
            createdUser.id,
            patchData
        );
        
        validateSuccessfulResponse(
            patchResponse,
            200
        );

        const patchedBody = await patchResponse.json();

        expect(patchedBody.name).toBe(patchData.name);
    });
});

test.describe("User Deletion", () => {

    test("should delete user", async ({ request }) => {

    const newUser = generateUser();

        const createResponse = await createUser(
            request,
            newUser
        );

        const createdUser = await createResponse.json();

        const deleteResponse = await deleteUser(
            request,
            createdUser.id
        );

    
        validateSuccessfulResponse(
            deleteResponse,
            200
        );
    });
});