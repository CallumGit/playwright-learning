function validateUsers(response) {

    if (response.status !== 200) {
    return {
        result: "FAIL",
        active: 0,
        inactive: 0
    };
}

if (!response.users || !Array.isArray(response.users)) {
    return {
        result: "FAIL",
        active: 0,
        inactive: 0
    };
}

if (response.users.length === 0) {
    return {
        result: "FAIL",
        active: 0,
        inactive: 0
    };
}


    let activeUsersCount = 0;
    let inactiveUsersCount = 0;

    for (let i = 0; i < response.users.length; i++) {
        let user = response.users[i];

        if (!user.name || user.active === undefined) {
            continue;
        }

        if (user.active) {
            activeUsersCount++;
        } else {
            inactiveUsersCount++;
        }
    }

    let result = activeUsersCount > inactiveUsersCount ? "PASS" : "FAIL";

    return {
        result: result,
        active: activeUsersCount,
        inactive: inactiveUsersCount
    };
}

module.exports = { validateUsers };