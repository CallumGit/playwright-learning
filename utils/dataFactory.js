function generateUser() {

    const timestamp = Date.now();

    return {
        id: timestamp,
        name: `TestUser${timestamp}`,
        email: `test_${timestamp}@example.com`
    };
}

module.exports = {
    generateUser
};