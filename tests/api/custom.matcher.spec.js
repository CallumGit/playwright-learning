const { test, expect } = require('@playwright/test');

require('../../utils/customMatchers');

test("should validate email using customer matcher", () => {

    const email = "test@example.com";

    expect(email).toBeValidEmail();
});

test("should fail invalid email", () => {

    const email = "invalidemail";

    expect(email).not.toBeValidEmail();
});

test("should validate username using custom matcher", () => {

    const name = "Thomas";

    expect(name).toBeValidUserName();
});

test("should reject username shorter than 3 characters", () => {

    const name = "Jo";

    expect(name).not.toBeValidUserName();
});