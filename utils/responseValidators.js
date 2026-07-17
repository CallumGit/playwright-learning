const { expect } = require('@playwright/test');

function validateSuccessfulResponse(response, expectedStatus = 200) {
    expect(response.status()).toBe(expectedStatus);
}

function validateJsonContentType(response) {
    const contentType = response.headers()['content-type'];

    expect(contentType).toContain('application/json');
}

function validateArrayResponse(response) {
    expect(Array.isArray(response)).toBe(true);

    expect(response.length).toBeGreaterThan(0);
}

module.exports = {
    validateSuccessfulResponse,
    validateJsonContentType,
    validateArrayResponse
};

