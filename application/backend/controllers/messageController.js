const messageService = require("../services/messageService");

const MessageController = {
    async getAllMessages(req, res) {
        const messages = await messageService.getAllMessages();
        res.json(messages);
    },
};

module.exports = MessageController;
