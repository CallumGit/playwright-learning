const BASE_URL = 'https://jsonplaceholder.typicode.com/users';
exports.BASE_URL = BASE_URL;

async function getUsers(request) {

    return request.get(BASE_URL);
}

async function createUser(
    request,
    payload,
    headers = {}
) {

    return request.post(BASE_URL, {
        headers,
        data: payload,
    });
}

async function updateUser(
    request,
    id,
    payload,
    headers = {}
) {

    return request.put(
        `${BASE_URL}/${id}`,
        {
            headers,
            data: payload
        }
    );
}

async function patchUser(
    request,
    id,
    payload,
    headers = {}
) {

    return request.patch(
        `${BASE_URL}/${id}`,
        {
            headers,
            data: payload
        }
    );
}


async function deleteUser(
    request,
    id,
    headers = {}
) {

    return request.delete(
        `${BASE_URL}/${id}`,
        {
            headers
        }
    );
}


module.exports = {
    getUsers,
    createUser,
    updateUser,
    patchUser,
    deleteUser
};