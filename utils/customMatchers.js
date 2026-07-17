const { expect } = require('@playwright/test');

expect.extend({

    toBeValidEmail(received) {

        const pass = 
        typeof received === 'string'
        && received.includes('@');

        return {
            pass,
            message: () => 
                `Expected ${received} to be a valid email`
        };
    },

    toBeValidUserName(received) {

        const pass = 
        received != null
        && typeof received === 'string'
        && received.length >= 3;

        return {
            pass,
            message: () =>
                `Expected ${received} to be a valid user name`
        };
    }
});