const { Message } = require("../models"); // Import models

const MessageService = {
    async getAllMessages() {
        try {
            console.log("Fetching messages..."); // Debug log
            const messages = await Message.findAll();
            console.log("Messages fetched:", messages); // Log fetched data
            return messages;
        } catch (error) {
            console.error("Error fetching messages:", error);
            throw error; // Rethrow error to be handled by the controller
        }
    },
};

module.exports = MessageService;
