const { test, expect } = require('@playwright/test');
const { 
    validateSuccessfulResponse, 
    validateJsonContentType,
    validateArrayResponse 
} = require('../../utils/responseValidators');
const { validateUsers } = require('../../utils/validateUsers');
const { createResponse } = require('../../utils/testData');
const { 
    validateUserStructure,
    validateStatus,
    validateEmail,
    validateWebsite
 } = require('../../utils/apiHelpers');
const { getUsers,
     getTransformedUsers
 } = require('../../services/users.service');

let response;
let body;



test.describe("API tests", () => {


test.beforeAll(async ({ request }) => {

    response = await getUsers(request);

    body = await response.json();
});

test("should validate every website", async () => {
    body.forEach(user => {
        validateWebsite(user.website); // we validate that every user's website contains a dot
    });
});

test("should validate every email", async () => {
    body.forEach(user => {
        validateEmail(user.email); // we validate that every user's email contains @ symbol
    });
});

test("should contain valid company name", async () => {

    expect(body[0]).toHaveProperty("company"); // we expect the first user to have company field

    expect(body[0].company).toHaveProperty("name"); // we expect the company to have name field

    expect(body[0].company.name).toBeTruthy(); // we expect the company name to be a non-empty string
});

test("should contain valid website field", async () => {

    expect(body[0]).toHaveProperty("website"); // we expect the first user to have website field

    validateWebsite(body[0].website); // we expect the website to contain a dot, which is a basic validation for website format
});

test("should return users from API", async () => {

    validateStatus(response, 200); // we validate that the response status is 200

    validateArrayResponse(body);

    body.forEach(user => {
        validateUserStructure(user); // we validate the structure of each user in the response
    });

    expect(body[0].id).toBe(1); // we expect the first user's id to be 1

    expect(body.length).toBe(10);

    expect(body[0].name).toBeTruthy();

    console.log(body);
    });

});

test.describe("validateUsers logic", () => {

test("should count inactive users correctly", () => {

    const apiResponse = createResponse([
        { name: "Alice", active: true },
        { name: "Bob", active: false },
        { name: "Charlie", active: false }
    ]);

    const result = validateUsers(apiResponse);

    expect(result.active).toBe(1);
    expect(result.inactive).toBe(2);

    expect(result.result).toBe("FAIL"); // more inactive than active → FAIL
});

test("should FAIL when the API response is not 200", () => {
        const apiResponse = {
            status: 500, 
            users: [
                { name: "Alice", active: true }
            ]
        };

        const result = validateUsers(apiResponse);

        expect(result.result).toBe("FAIL");
    });


test("should FAIL when users are missing", () => {
    const apiResponse = {
        status: 200 // no users found
    };

    const result = validateUsers(apiResponse);

    expect(result.result).toBe("FAIL");
});    

test("should ignore users without active field", () => {

    const apiResponse = createResponse ([
            { name: "Alice" }, // no active, will be always skipped and not counted
            { name: "Bob", active: true }
        ]);

    const result = validateUsers(apiResponse);

    expect(result.active).toBe(1);
    expect(result.inactive).toBe(0);
});

test("should FAIL when no valid users", () => {

    const apiResponse = createResponse ([
            { name: null, active: true },
            { name: "", active: false }
    ]);

    const result = validateUsers(apiResponse);

    expect(result.result).toBe("FAIL");
    });

test("should PASS when all users are active", () => {

    const apiResponse = createResponse ([
        { name: "Alice", active: true },
        { name: "Bob", active: true }
    ]);

    const result = validateUsers(apiResponse);

    expect(result.result).toBe("PASS"); 
    expect(result.active).toBe(2);
    expect(result.inactive).toBe(0);

});

});