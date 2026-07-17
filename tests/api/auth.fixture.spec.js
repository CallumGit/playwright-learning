const { test, expect } = require('../../fixtures/auth.fixture');

test("should receive auth token", async ({ authToken }) => {

    expect(authToken).toContain("token");
});