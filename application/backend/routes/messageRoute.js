const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');
// const authMiddleware = require('../middleware/authMiddleware');

// router.use(authMiddleware);

router.get('/', messageController.getAllMessages);
router.get('/:id', messageController.getMessageById);
router.get('/sender/:senderId', messageController.getMessagesBySender);
router.get('/receiver/:receiverId', messageController.getMessagesByReceiver);
router.get('/product/:productId', messageController.getMessagesByProduct);
router.get('/conversation/:user1Id/:user2Id', messageController.getConversation);
router.post('/', messageController.createMessage);
router.put('/:id', messageController.updateMessage);
router.delete('/:id', messageController.deleteMessage);

module.exports = router;