const userService = require("../services/userService");

const UserController = {
    async getAllUsers(req, res) {
        const users = await userService.getAllUsers();
        res.json(users);
    },
};

module.exports = UserController;
