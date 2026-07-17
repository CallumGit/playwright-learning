const { test, expect } = require('@playwright/test');

const { createTestUser } = require('../../utils/testHelpers');

test("should return createdUser from helper", async ({ request }) => {

    const {
        createdUser
    } = await createTestUser(request);

    expect(createdUser).toBeTruthy();

});

test("should return id of createdUser from helper", async ({ request }) => {

    const {
        createdUser
    } = await createTestUser(request);

    expect(createdUser.id).toBeTruthy();

});

test("should return matching user name", async ({ request }) => {

    const {
        createdUser,
        newUser
    } = await createTestUser(request);

    expect(createdUser.name).toBe(newUser.name);
});