const productService = require("../services/productService");

const DEFAULT_LIMIT = 100;
const DEFAULT_OFFSET = 0;

const ProductController = {
    async getAllProducts(req, res) {
        try {
            const { limit = DEFAULT_LIMIT, offset = DEFAULT_OFFSET } = req.query;
            const products = await productService.getAllProducts({
                limit: parseInt(limit),
                offset: parseInt(offset)
            });
            res.json(products);
        } catch (error) {
            console.error("Error fetching products:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    },

    async getProductsByCategoryId(req, res) {
        try {
            const categoryId = req.params.categoryId;
            const { limit = DEFAULT_LIMIT, offset = DEFAULT_OFFSET } = req.query;
            const products = await productService.getProductsByCategoryId(categoryId, {
                limit: parseInt(limit),
                offset: parseInt(offset)
            });
            res.json(products);
        } catch (error) {
            console.error("Error fetching products by category:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    },

    async getProductById(req, res) {
        try {
            const productId = req.params.id;
            const product = await productService.getProductById(productId);
            res.json(product);
        } catch (error) {
            console.error("Error fetching product by ID:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    },

    async searchProduct(req, res) {
        try {
            const { query } = req.query;
            const { limit = DEFAULT_LIMIT, offset = DEFAULT_OFFSET } = req.query;

            if (!query) {
                return res.status(400).json({ error: "Search query is required" });
            }

            const products = await productService.searchProduct(query, {
                limit: parseInt(limit),
                offset: parseInt(offset)
            });
            res.json(products);
        } catch (error) {
            console.error("Error searching products:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    },
};

module.exports = ProductController;