const { Message } = require("../models"); // Import models
const logger = require("../config/logger");

/**
 * Retrieves all messages from the database
 * @async
 * @function getAllMessages
 * @returns {Promise<Array<Message>>} Array of message objects
 * @throws {DatabaseError} If the database query fails
 */
const MessageService = {
    async getAllMessages() {
        try {
            logger.info("Fetching messages..."); // Debug log
            const messages = await Message.findAll();
            logger.info("Messages fetched:", messages); // Log fetched data
            return messages;
        } catch (error) {
            logger.error("Error fetching messages:", error);
            throw error; // Rethrow error to be handled by the controller
        }
    },
};

module.exports = MessageService;
