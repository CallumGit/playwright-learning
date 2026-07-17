const base = require('@playwright/test');

exports.test = base.test.extend({

    authToken: async ({}, use) => {

        const token = "fake-token-123";

        await use(token);
    }
});

exports.expect = base.expect;