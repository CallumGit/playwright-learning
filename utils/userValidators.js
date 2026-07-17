const { expect } = require('@playwright/test');

function validateUser(user) {
    expect(user.id).toBeTruthy();
    expect(user.name).toBeTruthy();
    expect(user.email).toContain('@');
}

function validateUserName(user) {
    expect(user.name).toBeTruthy();
}

function validateUserEmail(user) {
    expect(user.email).toContain('@');
}

module.exports = {
    validateUser,
    validateUserName,
    validateUserEmail
};