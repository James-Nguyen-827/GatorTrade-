const userService = require("../services/userService");
const logger = require("../config/logger");

const UserController = {
    async getAllUsers(req, res) {
        const users = await userService.getAllUsers();
        res.json(users);
    },

    async login(req, res) {
        try {
            const { email, password } = req.body;
            if (!email || !password) {
            }
            logger.info("logging in...", email, password);
            const user = await userService.login({ email, password }); // direct call to userService
            res.status(200).json({ user });
        } catch (error) {
            res.status(401).json({ error: error.message });
        }
    },

    async register(req, res) {
        try {
            const { name, email, password } = req.body;
            logger.info("registering user....", { name, email });
            // Validate required fields
            if (!name || !email || !password) {
                const missingFields = [];

                if (!name) missingFields.push("name");
                if (!email) missingFields.push("email");
                if (!password) missingFields.push("password");

                const missingFieldsMessage = missingFields.join(", ");
                const errorMessage = `Missing required fields: ${missingFieldsMessage}. All fields (name, email, password) are required.`;

                // Log the error with detailed information
                logger.error("Registration failed due to missing fields", {
                    error: errorMessage,
                    missingFields,
                    requestBody: req.body,
                });

                return res.status(400).json({
                    status: "error",
                    message: errorMessage,
                });
            }
            const user = await userService.register({
                name,
                email,
                password,
            });
            logger.info("user registered successfully!", {
                name,
                email,
            });
            res.status(201).json({ user });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },
};

module.exports = UserController;
