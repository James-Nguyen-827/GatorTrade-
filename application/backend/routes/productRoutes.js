// routes/categoryRoutes.js
const express = require("express");
const router = express.Router();
const {
    getAllProducts,
    getProductsByCategoryId,
    searchProduct,
    getProductById,
    createProduct,
} = require("../controllers/productController");

router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.get("/category/:categoryId", getProductsByCategoryId); // ✅ Renamed route
router.get("/search/all", searchProduct);
router.post("/", createProduct);
module.exports = router;
