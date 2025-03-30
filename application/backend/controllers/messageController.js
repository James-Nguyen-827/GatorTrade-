const messageService = require('../services/messageService');

exports.getAllMessages = async (req, res) => {
    try {
        const messages = await messageService.getAllMessages();
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getMessageById = async (req, res) => {
    try {
        const message = await messageService.getMessageById(req.params.id);
        if (!message) {
            return res.status(404).json({ message: 'Message not found' });
        }
        res.json(message);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getMessagesBySender = async (req, res) => {
    try {
        const messages = await messageService.getMessagesBySender(req.params.senderId);
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getMessagesByReceiver = async (req, res) => {
    try {
        const messages = await messageService.getMessagesByReceiver(req.params.receiverId);
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getMessagesByProduct = async (req, res) => {
    try {
        const messages = await messageService.getMessagesByProduct(req.params.productId);
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getConversation = async (req, res) => {
    try {
        const { user1Id, user2Id } = req.params;
        const productId = req.query.productId || null;
        const messages = await messageService.getConversation(user1Id, user2Id, productId);
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createMessage = async (req, res) => {
    try {
        const newMessage = await messageService.createMessage({
            ...req.body,
            senderId: req.user.id // Assuming you have authentication middleware
        });
        res.status(201).json(newMessage);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.updateMessage = async (req, res) => {
    try {
        const updatedMessage = await messageService.updateMessage(req.params.id, req.body);
        if (!updatedMessage) {
            return res.status(404).json({ message: 'Message not found' });
        }
        res.json(updatedMessage);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteMessage = async (req, res) => {
    try {
        const result = await messageService.deleteMessage(req.params.id);
        if (!result) {
            return res.status(404).json({ message: 'Message not found' });
        }
        res.json({ message: 'Message deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};