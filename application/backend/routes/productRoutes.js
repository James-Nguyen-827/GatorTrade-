// routes/categoryRoutes.js
const express = require("express");
const multer = require("multer");
const router = express.Router();
const {
    getAllProducts,
    getProductsByCategoryId,
    searchProduct,
    getProductById,
    createProduct,
    deleteProductById,
    getProductsByUserId,
    getProductsByStatus,
} = require("../controllers/productController");

// Use memory storage for file handling (you can use disk storage as well)
const storage = multer.memoryStorage(); // This stores the file in memory
const upload = multer({ storage });

router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.get("/status/:status", getProductsByStatus);
router.get("/category/:categoryId", getProductsByCategoryId);
router.get("/search/all", searchProduct);
// 'media' is the key in the form-data used to send the files
router.post("/", upload.array("media"), createProduct);
router.delete("/:productId", deleteProductById);
router.get("/user/:userId", getProductsByUserId);

module.exports = router;
