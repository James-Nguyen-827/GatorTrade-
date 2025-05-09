const messageService = require("../services/messageService");
const logger = require("../config/logger");
const { DEFAULT_LIMIT, DEFAULT_OFFSET } = require("../utils/constants");

const MessageController = {
    /**
     * Retrieves all messages from the database.
     * Intended for admin/debugging use only, not user-specific.
     *
     * @param {Object} req - Express request object.
     * @param {Object} res - Express response object.
     * @returns {void}
     */
    async getAllMessages(req, res) {
        const messages = await messageService.getAllMessages();
        res.json(messages);
    },

    /**
     * Retrieves messages where the user is either the sender or receiver.
     * Supports pagination via query params: `limit` and `offset`.
     *
     * @param {Object} req - Express request object.
     * @param {Object} res - Express response object.
     * @param {string} req.params.userId - The ID of the user whose messages to fetch.
     * @param {number} [req.query.limit] - Max number of messages to return (default from constants).
     * @param {number} [req.query.offset] - Number of messages to skip (default from constants).
     * @returns {void}
     */
    async getMessagesByUserId(req, res) {
        const userId = req.params.userId;
        const limit = parseInt(req.query.limit) || DEFAULT_LIMIT;
        const offset = parseInt(req.query.offset) || DEFAULT_OFFSET;

        logger.info(
            `📨 Fetching messages for userId: ${userId} with limit=${limit}, offset=${offset}`
        );

        try {
            const messages = await messageService.getMessagesByUserId(userId, {
                limit,
                offset,
            });
            logger.info(
                `✅ Retrieved ${messages.length} messages for userId: ${userId}`
            );
            res.status(200).json(messages);
        } catch (error) {
            logger.error(
                `❌ Error retrieving messages for userId ${userId}:`,
                error
            );
            res.status(500).json({ error: error.message });
        }
    },

    /**
     * Retrieves a single message by its unique ID.
     * Includes sender, receiver, and product information.
     *
     * @param {Object} req - Express request object.
     * @param {Object} res - Express response object.
     * @param {string} req.params.messageId - The ID of the message to retrieve.
     * @returns {void}
     */
    async getMessageById(req, res) {
        const messageId = req.params.id;

        logger.info(`📩 Fetching message with ID: ${messageId}`);

        try {
            const message = await messageService.getMessageById(messageId);
            logger.info(`✅ Retrieved message ID: ${messageId}`);
            res.status(200).json(message);
        } catch (error) {
            logger.error(
                `❌ Error retrieving message with ID ${messageId}:`,
                error
            );
            res.status(404).json({ error: error.message });
        }
    },

    /**
     * Controller method to handle sending a message.
     *
     * @param {Object} req - The request object containing message details.
     * @param {Object} res - The response object to send back the result.
     * @returns {Promise<void>} Sends a response with the created message or an error message.
     */
    async sendMessage(req, res) {
        const { senderId, receiverId, messageContent, productId } = req.body;

        logger.info(
            `📨 Received request to send message from senderId ${senderId} to receiverId ${receiverId}`
        );

        try {
            // Send the message by calling the service method
            const newMessage = await messageService.sendMessage({
                senderId,
                receiverId,
                messageContent,
                productId,
            });

            logger.info(
                `✅ Message successfully sent with ID: ${newMessage.id}`
            ); // Log successful message creation

            // Send back the created message in the response
            res.status(201).json(newMessage);
        } catch (error) {
            // Log the error and send back the appropriate response
            logger.error(
                `❌ Error while sending message from senderId ${senderId} to receiverId ${receiverId}:`,
                error
            );
            res.status(500).json({
                error: error.message || "Failed to send message",
            });
        }
    },
};

module.exports = MessageController;
