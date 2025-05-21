const { User } = require("../models"); // Import models
const logger = require("../config/logger");
const bcrypt = require("bcrypt");
const { EMAIL_CHECK_REGEX } = require("../utils/constants");
const { Op } = require("sequelize");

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

    async login({ email, password }) {
        logger.info("Fetching users...", email, password);
        const user = await User.findOne({ where: { email } });
        if (!user) throw new Error("Invalid email or password");

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) throw new Error("Invalid email or password");

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            userName: user.userName,
        };
    },

    async register({ name, email, password }) {
        const userName = email;
        // Check if email or userName already exists

        const existingUser = await User.findOne({
            where: {
                [Op.or]: [{ email }, { userName }],
            },
        });

        if (existingUser) {
            throw new Error("Email or username already in use");
        }

        // Validate email format for @sfsu.edu

        if (!EMAIL_CHECK_REGEX.test(email)) {
            throw new Error("Please use your SFSU Official Email to register!");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            userName,
            email,
            password: hashedPassword,
        });

        return {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
        };
    },
};
module.exports = UserService;
