const {
    test,
    expect
} = require('../../fixtures/app.fixture');

test("should receive user and token", async ({ 
    testUser,
    authToken
}) => {

    expect(testUser.id).toBeTruthy();

    expect(authToken).toContain("token");
});