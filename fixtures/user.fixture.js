const base = require('@playwright/test');

const {
    createTestUser
} = require('../utils/testHelpers');

const {
    deleteUser
} = require('../services/users.service');

exports.test = base.test.extend({

    testUser: async ({ request }, use) => {

        const {
            createdUser
        } = await createTestUser(request);
        
        await use({
            createdUser,
            createdAt: new Date()
        });

        await deleteUser(
            request,
            createdUser.id
        );

        console.log(
            `Cleanup user ${createdUser.id}`
        );
    },

    timestamp: async ({}, use) => {
            await use(new Date());
        }

});

exports.expect = base.expect;