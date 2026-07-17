function createResponse(users, status = 200) {
    return {
        status,
        users
    };
}

module.exports = { createResponse };