const base = require('@playwright/test');

const {
    createTestUser
} = require('../utils/testHelpers');

exports.test = base.test.extend({

    authToken: async ({}, use) => {

        await use("shared-token");
    },

    testUser: async ({ request }, use) => {

        const {
            createdUser
        } = await createTestUser(request);

        await use(createdUser);
    }
});

exports.expect = base.expect;