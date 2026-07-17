const { test, expect } = require('@playwright/test');

test("should filter user by id", async ({ request }) => {

    const response = await request.get(
        "https://jsonplaceholder.typicode.com/users?id=1"
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body)).toBe(true);

    expect(body.length).toBe(1);

    expect(body[0].id).toBe(1);
}); 

test("should filter user by username", async ({ request }) => {

    const response = await request.get(
        "https://jsonplaceholder.typicode.com/users?username=Bret"
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body[0].username).toBe("Bret");

});

test("should filter using every query params object", async ({ request }) => {
    
    const response = await request.get(
    "https://jsonplaceholder.typicode.com/users",
    {
        params: {
            id: 1
        }
    }
);

expect(response.status()).toBe(200);

const body = await response.json();

expect(body[0].id).toBe(1);

});

test("should filter using many query params", async ({ request }) => {

    const response = await request.get(
        "https://jsonplaceholder.typicode.com/users",
        {
            params: {
                id: 1,
                username: "Bret"
            }
        }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.length).toBe(1);

    expect(body[0].username).toBe("Bret");
});

test("should return empty array for invalid user", async ({ request }) => {

    const response = await request.get(
        "https://jsonplaceholder.typicode.com/users",
        {
            params: {
                id: 9999
            }
        }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toEqual([]);
});

test("should filter user by email", async ({ request }) => {

    const response = await request.get(
        "https://jsonplaceholder.typicode.com/users",
        {
            params: {
                email: "Sincere@april.biz"
            }
        }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body[0].email).toBe("Sincere@april.biz");
});