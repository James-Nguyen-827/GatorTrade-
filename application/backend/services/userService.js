const { User } = require("../models"); // Import models

const UserService = {
    async getAllUsers() {
        try {
            console.log("Fetching messages..."); // Debug log
            const users = await User.findAll();
            console.log("Users fetched:", users); // Log fetched data
            return users;
        } catch (error) {
            console.error("Error fetching users:", error);
            throw error; // Rethrow error to be handled by the controller
        }
    },
};
module.exports = UserService;
