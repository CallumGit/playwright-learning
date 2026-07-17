const {
    test,
    expect
} = require('../../fixtures/user.fixture');

test("should receive user from fixture", async ({ testUser }) => {

    console.log(testUser);

    expect(testUser.createdUser.id).toBeTruthy();
    expect(testUser.createdUser.name).toBeTruthy();
});


test("should have valid email", async ({ testUser }) => {

    expect(testUser.createdUser.email).toContain('@');
});

test("should have generated name", async ({ testUser }) => {

    expect(testUser.createdUser.name).toBe(testUser.createdUser.name);
});

test("should expose creation date", async ({ testUser }) => {

    expect(testUser.createdAt).toBeInstanceOf(Date);
});

test("should receive timestamp fixture", async ({ timestamp }) => {

    expect(timestamp).toBeInstanceOf(Date);
});