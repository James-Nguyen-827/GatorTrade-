const { User } = require("../models"); // Import models
const logger = require("../config/logger");

/**
 * Retrieves all user records from the database
 * @async
 * @function getAllUsers
 * @returns {Promise<Array<User>>} Array of user objects
 * @throws {DatabaseError} If the database query fails
 */
const UserService = {
    async getAllUsers() {
        try {
            logger.info("Fetching messages..."); // Debug log
            const users = await User.findAll();
            logger.info("Users fetched:", users); // Log fetched data
            return users;
        } catch (error) {
            logger.error("Error fetching users:", error);
            throw error; // Rethrow error to be handled by the controller
        }
    },
};
module.exports = UserService;
