// routes/categoryRoutes.js
const express = require("express");
const router = express.Router();
const {
    getAllProducts,
    getProductsByCategoryId,
    searchProduct,
    getProductById,
} = require("../controllers/productController");

router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.get("/category/:categoryId", getProductsByCategoryId); // ✅ Renamed route
router.get("/search/all", searchProduct);
module.exports = router;
