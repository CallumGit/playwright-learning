const { test, expect } = require('@playwright/test');

const { generateUser } = require('../../utils/dataFactory');
const { createUser } = require('../../services/users.service');
const { validateSuccessfulResponse } = require('../../utils/responseValidators');
const { createAuthHeaders } = require('../../utils/authHelper');

let newUser;
let staticUser;
let headers;

test.beforeEach(async () => {

    newUser = generateUser(); 
    headers = createAuthHeaders("hook-token-123");
}); // This hook creates a new user before each test in this file

test("should create user with hook data", async ({ request }) => {

    const response = await createUser(
        request,
        newUser
    );

    validateSuccessfulResponse(response, 201);

    const body = await response.json();

    expect(body.name).toBe(newUser.name);
    expect(body.email).toBe(newUser.email);
});

test("should contain valid generated email", async () => {

    expect(newUser.email).toContain("@");
});

test.beforeAll(async () => {

    staticUser = generateUser();
});

test("should show beforeAll user", async () => {

    console.log(staticUser);
});


test("should use shared auth headers", async ({ request }) => {

    const response = await request.get(
        "https://jsonplaceholder.typicode.com/users",
        {
            headers
        }
    );

    validateSuccessfulResponse(response, 200);
});

test("should create authenticated user using hooks", async ({ request }) => {

    const response = await createUser(
        request,
        newUser
    );

    validateSuccessfulResponse(response, 201);

    const body = await(response.json());

    expect(body.name).toBe(newUser.name);
    expect(body.email).toBe(newUser.email);
});

