const express = require("express");
const router = express.Router();
const {
    getAllUsers,
    login,
    register,
} = require("../controllers/userController");

router.get("/", getAllUsers);
router.post("/login", login);
router.post("/register", register);

module.exports = router;
