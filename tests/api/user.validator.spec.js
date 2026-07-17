const { test, expect } = require('@playwright/test');

const { createTestUser } = require('../../utils/testHelpers');

const { validateUser, validateUserEmail, validateUserName } = require('../../utils/userValidators');

const { toBeValidEmail, toBeValidUserName } = require('../../utils/customMatchers');

test("should validate created user", async ({ request }) => {

    const {
        createdUser
    } = await createTestUser(request);

    validateUser(createdUser);

});

test("they should validate created users name", async ({ request }) => {

    const {
        createdUser
    } = await createTestUser(request);

    validateUserName(createdUser);
});

test("should validate created users email", async ({ request }) => {

    const {
        createdUser
    } = await createTestUser(request);

    validateUserEmail(createdUser);
});