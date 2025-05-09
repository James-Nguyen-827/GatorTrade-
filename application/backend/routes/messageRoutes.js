const express = require("express");
const router = express.Router();
const {
    getAllMessages,
    getMessageById,
    getMessagesByUserId,
    sendMessage,
} = require("../controllers/messageController");

router.get("/", getAllMessages);
router.get("/:id", getMessageById);
router.get("/user/:userId", getMessagesByUserId);
router.post("/", sendMessage);

module.exports = router;
