// routes/categoryRoutes.js
const express = require("express");
const router = express.Router();
const {
    getAllProducts,
    getProductsByCategoryId,
    searchProduct,
} = require("../controllers/productController");

router.get("/", getAllProducts);
router.get("/category/:categoryId", getProductsByCategoryId); // ✅ Renamed route
router.get("/search", searchProduct);
module.exports = router;
