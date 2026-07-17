const { test, expect } = require('@playwright/test');
const { 
    validateSuccessfulResponse, 
    validateJsonContentType 
} = require('../../utils/responseValidators');
const { createUser, deleteUser } = require('../../services/users.service');
const { generateUser } = require('../../utils/dataFactory');

test("should create a user", async ({request}) => {

    const newUser = generateUser();

    console.log(newUser);

    const response = await createUser(request, newUser);

    validateSuccessfulResponse(response, 201);

    validateJsonContentType(response);

    const body = await response.json();

    expect(body.name).toBe(newUser.name);
    expect(body.email).toBe(newUser.email);
});

test("should create and retrive user", async ({ request }) => {

    const newUser = generateUser();

    console.log(newUser);

    const response = await createUser(request, newUser);
    
    validateSuccessfulResponse(response, 201);
    validateJsonContentType(response);

    const createdUser = await response.json();

    expect(createdUser).toHaveProperty("id");
    expect(createdUser.name).toBe(newUser.name);
    expect(createdUser.email).toBe(newUser.email);

});

test("should delete a user", async ({ request }) => {

    const response = await deleteUser(request, 1);

    expect([200, 204]).toContain(response.status());
});
