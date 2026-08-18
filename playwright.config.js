const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',

    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    reporter: [['list'], ['html', { open: 'never' }]],

    use: {
        baseURL: 'https://jsonplaceholder.typicode.com',
        trace: 'on-first-retry',
    },

    projects: [
        {
            name: 'api',
            testDir: './tests/api',
            use: {
                baseURL: 'https://jsonplaceholder.typicode.com',
            },
        },
        {
            name: 'ui-setup',
            testDir: './tests/ui',
            testMatch: /auth\.setup\.js/,
            use: {
                baseURL: 'https://www.saucedemo.com',
            },
        },
        {
            name: 'ui',
            testDir: './tests/ui',
            testIgnore: /auth\.setup\.js/,
            dependencies: ['ui-setup'],
            use: {
                baseURL: 'https://www.saucedemo.com',
                storageState: 'playwright/.auth/user.json',
            },
        },
    ],
});