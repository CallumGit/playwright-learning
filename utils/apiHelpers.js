const {expect } = require('@playwright/test');

function validateUserStructure(user) {

    expect(user, "User should have id").toHaveProperty("id");
    expect(user, "User should have name").toHaveProperty("name");
    expect(user, "User should have email").toHaveProperty("email");

    expect(user.id).toBeTruthy();

    validateEmail(user.email);
}

function validateEmail(email) {
    expect(
        email,
        "Expected email to contain @ symbol"
    ).toContain("@");
}

function validateWebsite(website) {
    expect(
        website,
        "Expected website to contain dot"
    ).toContain(".");
}

function validateStatus(response, expectedStatus) {

    expect(
        response.status(),
        `Expected status to be ${expectedStatus}`
    ).toBe(expectedStatus);
}


module.exports = {
    validateUserStructure,
    validateStatus,
    validateEmail,
    validateWebsite
};