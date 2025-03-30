const messageRepository = require('../repositories/messagesRepository');
const userRepository = require('../repositories/userRepository');
const productRepository = require('../repositories/productRepository');

class MessageService {
    async getAllMessages() {
        return await messageRepository.findAll();
    }

    async getMessageById(id) {
        return await messageRepository.findById(id);
    }

    async getMessagesBySender(senderId) {
        return await messageRepository.findBySender(senderId);
    }

    async getMessagesByReceiver(receiverId) {
        return await messageRepository.findByReceiver(receiverId);
    }

    async getMessagesByProduct(productId) {
        return await messageRepository.findByProduct(productId);
    }

    async getConversation(user1Id, user2Id, productId = null) {
        const where = {
            [db.Sequelize.Op.or]: [
                {
                    senderId: user1Id,
                    receiverId: user2Id
                },
                {
                    senderId: user2Id,
                    receiverId: user1Id
                }
            ]
        };

        if (productId) {
            where.productId = productId;
        }

        return await db.Message.findAll({
            where,
            include: [
                {
                    model: db.User,
                    as: 'Sender',
                    attributes: ['id', 'name', 'userName']
                },
                {
                    model: db.User,
                    as: 'Receiver',
                    attributes: ['id', 'name', 'userName']
                },
                {
                    model: db.Product,
                    attributes: ['id', 'name']
                }
            ],
            order: [['createdAt', 'ASC']]
        });
    }

    async createMessage(messageData) {
        // Verify sender exists
        const sender = await userRepository.findById(messageData.senderId);
        if (!sender) {
            throw new Error('Sender not found');
        }

        // Verify receiver exists
        const receiver = await userRepository.findById(messageData.receiverId);
        if (!receiver) {
            throw new Error('Receiver not found');
        }

        // Verify product exists if provided
        if (messageData.productId) {
            const product = await productRepository.findById(messageData.productId);
            if (!product) {
                throw new Error('Product not found');
            }
        }

        return await messageRepository.create(messageData);
    }

    async updateMessage(id, messageData) {
        return await messageRepository.update(id, messageData);
    }

    async deleteMessage(id) {
        return await messageRepository.delete(id);
    }
}

module.exports = new MessageService();