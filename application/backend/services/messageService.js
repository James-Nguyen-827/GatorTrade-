const { Message, User } = require("../models"); // Import models
const logger = require("../config/logger");
const { Op } = require("sequelize");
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

    async getMessagesByUserId(userId, { limit, offset }) {
        try {
            logger.info(
                `📨 Fetching messages for userId: ${userId} with limit=${limit}, offset=${offset}`
            ); // Log query intent

            const messages = await Message.findAll({
                where: {
                    [Op.or]: [{ senderId: userId }, { receiverId: userId }],
                },
                order: [["createdAt", "DESC"]],
                limit,
                offset,
            });

            logger.info(
                `✅ Retrieved ${messages.length} messages for userId: ${userId}`
            ); // Log success and count
            return messages;
        } catch (error) {
            logger.error(
                `❌ Error fetching messages for userId ${userId}:`,
                error
            ); // Log error details
            throw error; // Rethrow for controller to handle
        }
    },

    /**
     * Fetch a single message by its ID.
     *
     * @param {number|string} messageId - The ID of the message to retrieve.
     * @returns {Promise<Object>} The message object if found.
     * @throws Will throw an error if the message is not found or a DB error occurs.
     */
    async getMessageById(messageId) {
        try {
            logger.info(`📩 Fetching message with ID: ${messageId}`); // Log intent

            const message = await Message.findOne({
                where: { id: messageId },
            });

            if (!message) {
                logger.warn(`⚠️ No message found with ID: ${messageId}`); // Log not found
                throw new Error(
                    "Message not found for messageId: " + messageId
                );
            }

            logger.info(`✅ Message fetched successfully for ID: ${messageId}`); // Log success
            return message;
        } catch (error) {
            logger.error(
                `❌ Error fetching message with ID ${messageId}:`,
                error
            ); // Log error
            throw error;
        }
    },

    /**
     * Sends a message from the sender to the receiver and stores it in the database.
     *
     * @param {Object} messageData - The details of the message.
     * @param {number} messageData.senderId - The ID of the sender.
     * @param {number} messageData.receiverId - The ID of the receiver.
     * @param {string} messageData.messageContent - The content of the message.
     * @param {number} [messageData.productId] - Optional product ID associated with the message.
     * @returns {Promise<Object>} The created message object.
     * @throws Will throw an error if the message cannot be saved due to a database error.
     */
    async sendMessage({ senderId, receiverId, messageContent, productId }) {
        try {
            logger.info(
                `📨 Attempting to save message from senderId ${senderId} to receiverId ${receiverId} regarding productId ${productId}`
            ); // Log intent

            // Check for missing required fields
            if (!senderId || !receiverId || !messageContent || !productId) {
                logger.warn(
                    `⚠️ Missing required fields: senderId, receiverId, messageContent, or productId.`
                ); // Log missing data
                throw new Error(
                    "senderId, receiverId, messageContent, and productId are required."
                );
            }

            // Validate that senderId exists in the User table
            const sender = await User.findByPk(senderId);
            if (!sender) {
                logger.warn(`⚠️ No user found with senderId: ${senderId}`);
                throw new Error(`No user found with senderId: ${senderId}`);
            }

            // Validate that receiverId exists in the User table
            const receiver = await User.findByPk(receiverId);
            if (!receiver) {
                logger.warn(`⚠️ No user found with receiverId: ${receiverId}`);
                throw new Error(`No user found with receiverId: ${receiverId}`);
            }

            // Validate that productId exists in the Product table
            const product = await Product.findByPk(productId);
            if (!product) {
                logger.warn(`⚠️ No product found with productId: ${productId}`);
                throw new Error(
                    `No product found with productId: ${productId}`
                );
            }

            // Save the new message to the database
            const newMessage = await Message.create({
                senderId,
                receiverId,
                messageContent,
                productId, // Product ID is now compulsory
            });

            logger.info(
                `✅ Message saved successfully with ID: ${newMessage.id}`
            ); // Log success
            return newMessage; // Return the created message object
        } catch (error) {
            logger.error(
                `❌ Error saving message from senderId ${senderId} to receiverId ${receiverId}:`,
                error
            ); // Log error
            throw error;
        }
    },
};

module.exports = MessageService;
