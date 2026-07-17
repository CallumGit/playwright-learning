const base = require('@playwright/test');

exports.test = base.test.extend({

    environment: async ({}, use) => {

    const env = process.env.TEST_ENV || "test";

    await use({
     baseUrl:   "https://jsonplaceholder.typicode.com",
     environment: env 
        });
    }
});

exports.expect = base.expect;