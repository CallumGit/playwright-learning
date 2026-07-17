const { createUser } = require('../services/users.service');
const { patchUser } = require('../services/users.service');
const { generateUser } = require('../utils/dataFactory');
const { deleteUser } = require('../services/users.service');

async function createTestUser(request) {
    const newUser = generateUser();

    const response = await createUser(request, newUser);
    const createdUser = await response.json();

    return {
        newUser,
        createdUser,
        response
    };
}

async function patchTestUser(request, userId, patchData) {
    const response = await patchUser(request, userId, patchData);
    const patchedUser = await response.json();

    return {
        patchedUser,
        response
    };
}

async function createAndPatchUser(
    request,
    patchData
) {
    const { createdUser } = await createTestUser(request);

    const {
        response, 
        patchedUser
    } = await patchTestUser(
        request,
        createdUser.id,
        patchData
    );

    return {
        createdUser,
        patchedUser,
        response
    };
}

async function deleteTestUser(
    request,
    userId
) {
    const response = await deleteUser(
        request,
        userId
    );

    return {
        response
    };
}

async function createAndDeleteUser(
    request
) {
    const { createdUser } = await createTestUser(request);

    const { response } = await deleteTestUser(
        request,
        createdUser.id
    );

    return {
        response,
        createdUser
    };
}

async function createPatchAndDeleteUser(
    request,
    patchData
) {
    const { createdUser } = await createTestUser(request);

    const { response: patchResponse,
        patchedUser
        } = await patchTestUser(
        request,
        createdUser.id,
        patchData
    );

    const { response: deleteResponse } = await deleteTestUser(
        request,
        createdUser.id
    );

    return{
        createdUser,
        patchedUser,
        patchResponse,
        deleteResponse
    };
}


module.exports = {
    createTestUser,
    patchTestUser,
    createAndPatchUser,
    deleteTestUser,
    createAndDeleteUser,
    createPatchAndDeleteUser
};