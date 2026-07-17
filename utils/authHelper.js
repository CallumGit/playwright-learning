function createAuthHeaders(token) {

    return {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
    };
}

module.exports = {
    createAuthHeaders
};