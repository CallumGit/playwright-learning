const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',

    // Fail the build if you accidentally left test.only in the code
    forbidOnly: !!process.env.CI,

    // Retry failed tests — but only on CI, not locally
    retries: process.env.CI ? 2 : 0,

    // Reporter: 'list' in terminal + a browsable HTML report
    reporter: [['list'], ['html', { open: 'never' }]],

    use: {
        baseUrl: 'https://jsonplaceholder.typicode.com',
        trace: 'on-first-retry',  // record a trace when a test retries
    },

    projects: [
        {
            name: 'api',
            testDir: './tests/api',
        },
        {
            name: 'ui',
            testDir: './tests/ui',
            },
    ],
});