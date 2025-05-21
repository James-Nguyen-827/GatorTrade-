const { Message, User, Product, Media } = require("../models"); // Import models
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
            logger.info("📨 Fetching all messages...");

            const messages = await Message.findAll({
                include: [
                    {
                        model: Product,
                        include: [
                            {
                                model: Media,
                                attributes: ["id", "url", "type"], // Only necessary fields
                            },
                        ],
                        attributes: ["id", "name", "description", "price"],
                    },
                ],
                order: [["createdAt", "DESC"]],
            });

            logger.info(`✅ Fetched ${messages.length} messages`);
            return messages;
        } catch (error) {
            logger.error("❌ Error fetching all messages:", error);
            throw error;
        }
    },

    async getMessagesByUserId(userId, { limit, offset }) {
        try {
            logger.info(
                `📨 Fetching messages for userId: ${userId} with limit=${limit}, offset=${offset}`
            );

            const messages = await Message.findAll({
                where: {
                    [Op.or]: [{ senderId: userId }, { receiverId: userId }],
                },
                order: [["createdAt", "DESC"]],
                limit,
                offset,

                // ↳ only keep the Message columns you really need
                attributes: [
                    "id",
                    "messageContent",
                    "senderId",
                    "receiverId",
                    "createdAt",
                ],

                include: [
                    // ----- product (with media) -----
                    {
                        model: Product,
                        attributes: ["id", "name", "description", "price"],
                        include: [
                            {
                                model: Media,
                                attributes: ["id", "url", "type"],
                            },
                        ],
                    },
                    // ----- sender -----
                    {
                        model: User,
                        as: "Sender", // must match association alias
                        attributes: ["id", "name", "email"],
                    },
                    // ----- receiver -----
                    {
                        model: User,
                        as: "Receiver", // must match association alias
                        attributes: ["id", "name", "email"],
                    },
                ],
            });

            logger.info(
                `✅ Retrieved ${messages.length} messages for userId: ${userId}`
            );
            return messages;
        } catch (error) {
            logger.error(
                `❌ Error fetching messages for userId ${userId}:`,
                error
            );
            throw error;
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
            logger.info(`📩 Fetching message with ID: ${messageId}`);

            const message = await Message.findOne({
                where: { id: messageId },
                include: [
                    // ----- product & related media -----
                    {
                        model: Product,
                        attributes: ["id", "name", "description", "price"],
                        include: [
                            {
                                model: Media,
                                attributes: ["id", "url", "type"],
                            },
                        ],
                    },
                    // ----- sender -----
                    {
                        model: User,
                        as: "Sender", // must match the alias in Message.associate
                        attributes: ["id", "name", "email"], // tailor fields as needed
                    },
                    // ----- receiver -----
                    {
                        model: User,
                        as: "Receiver", // must match the alias in Message.associate
                        attributes: ["id", "name", "email"],
                    },
                ],
            });

            if (!message) {
                logger.warn(`⚠️ No message found with ID: ${messageId}`);
                throw new Error(
                    `Message not found for messageId: ${messageId}`
                );
            }

            logger.info(`✅ Message fetched successfully for ID: ${messageId}`);
            return message;
        } catch (error) {
            logger.error(
                `❌ Error fetching message with ID ${messageId}:`,
                error
            );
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
                `📨 Attempting to save message from senderId ${senderId} to receiverId ${receiverId} for productId ${productId}`
            );

            if (!senderId || !receiverId || !messageContent || !productId) {
                throw new Error("All fields are required.");
            }

            const sender = await User.findByPk(senderId);
            if (!sender)
                throw new Error(`No user found with senderId: ${senderId}`);

            const receiver = await User.findByPk(receiverId);
            if (!receiver)
                throw new Error(`No user found with receiverId: ${receiverId}`);

            const product = await Product.findByPk(productId);
            if (!product)
                throw new Error(
                    `No product found with productId: ${productId}`
                );

            // ✅ Check if a message already exists between sender & receiver for the product
            const existingMessage = await Message.findOne({
                where: { senderId, receiverId, productId },
            });

            if (existingMessage) {
                logger.warn(
                    `⚠️ Message already sent from ${senderId} to ${receiverId} for product ${productId}`
                );
                return {
                    isMessageSentForProduct: true,
                    message:
                        "Message already sent for this product to this user.",
                };
            }

            // ✅ Proceed to create message
            const newMessage = await Message.create({
                senderId,
                receiverId,
                messageContent,
                productId,
            });

            logger.info(`✅ Message created with ID ${newMessage.id}`);
            return {
                isMessageSentForProduct: false,
                message: newMessage,
            };
        } catch (error) {
            logger.error("❌ Error creating message:", error);
            throw error;
        }
    },
};

module.exports = MessageService;
