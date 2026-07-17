const {
    test,
    expect
} = require('../../fixtures/environment.fixture');

test("should receive environment config", async ({ environment }) => {

    expect(environment.baseUrl).toBe("https://jsonplaceholder.typicode.com");

    expect(environment.environment).toBeTruthy();

    console.log(environment);
});

test("should use valid environment", async ({ environment }) => {

    expect(environment.environment).toBeTruthy();

    expect(typeof environment.environment).toBe("string");
   
    expect(
        ["test", "staging"]).toContain(environment.environment);

    console.log(environment);
});