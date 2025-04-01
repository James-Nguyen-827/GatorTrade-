const productService = require("../services/productService");

const ProductController = {
    async getAllProducts(req, res) {
        const products = await productService.getAllProducts();
        res.json(products);
    },

    async getProductsByCategoryId(req, res) {
        let categoryId = req.params.categoryId;
        const products =
            await productService.getProductsByCategoryId(categoryId);
        res.json(products);
    },

    async getProductById(req, res) {
        let productId = req.params.id;
        const product =
            await productService.getProductById(productId);
        res.json(product);
    },

    async searchProduct(req, res) {
        try {
            const { query } = req.query; // ✅ Get search query from request params
            if (!query) {
                return res
                    .status(400)
                    .json({ error: "Search query is required" });
            }
            const products = await productService.searchProduct(query);
            res.json(products);
        } catch (error) {
            console.error("Error searching products:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    },
};

module.exports = ProductController;
