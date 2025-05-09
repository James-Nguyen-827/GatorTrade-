const productService = require("../services/productService");
const logger = require("../config/logger");
const { DEFAULT_LIMIT, DEFAULT_OFFSET } = require("../utils/constants");

const ProductController = {
    /**
     * Get all products with pagination support
     * @param {Object} req - Express request object
     * @param {Object} res - Express response object
     * @returns {Promise<void>} - Returns a JSON array of products or error message
     */
    async getAllProducts(req, res) {
        try {
            const { limit = DEFAULT_LIMIT, offset = DEFAULT_OFFSET } =
                req.query;
            const products = await productService.getAllProducts({
                limit: parseInt(limit),
                offset: parseInt(offset),
            });
            res.json(products);
        } catch (error) {
            logger.error("Error fetching products:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    },

    /**
     * Get products by category ID with pagination support
     * @param {Object} req - Express request object with categoryId parameter
     * @param {Object} res - Express response object
     * @returns {Promise<void>} - Returns a JSON array of products in the specified category or error message
     */
    async getProductsByCategoryId(req, res) {
        try {
            const categoryId = req.params.categoryId;
            const { limit = DEFAULT_LIMIT, offset = DEFAULT_OFFSET } =
                req.query;
            const products = await productService.getProductsByCategoryId(
                categoryId,
                {
                    limit: parseInt(limit),
                    offset: parseInt(offset),
                }
            );
            res.json(products);
        } catch (error) {
            logger.error("Error fetching products by category:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    },

    /**
     * Get a single product by its ID
     * @param {Object} req - Express request object with product ID parameter
     * @param {Object} res - Express response object
     * @returns {Promise<void>} - Returns a JSON object of the product or error message
     */
    async getProductById(req, res) {
        try {
            const productId = req.params.id;
            const product = await productService.getProductById(productId);
            res.json(product);
        } catch (error) {
            logger.error("Error fetching product by ID:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    },

    /**
     * Search for products based on a query string with pagination support
     * @param {Object} req - Express request object with search query parameter
     * @param {Object} res - Express response object
     * @returns {Promise<void>} - Returns a JSON array of matching products or error message
     */
    async searchProduct(req, res) {
        try {
            const { query } = req.query;
            const {
                limit = DEFAULT_LIMIT,
                offset = DEFAULT_OFFSET,
                categoryId,
            } = req.query;

            const products = await productService.searchProduct(query, {
                limit: parseInt(limit),
                offset: parseInt(offset),
                categoryId: categoryId,
            });
            res.json(products);
        } catch (error) {
            logger.error("Error searching products:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    },

    /**
     * Create a product with media
     * Validates required fields and calls the service to handle S3 upload and product creation.
     *
     * @param {Object} req - Request object
     * @param {Object} res - Response object
     */
    async createProduct(req, res) {
        const { name, description, price, categoryId } = req.body;
        const media = req.files; // Files uploaded via 'media' field

        // Validate required fields
        if (
            !name ||
            !description ||
            !price ||
            !categoryId ||
            !media ||
            media.length === 0
        ) {
            return res
                .status(400)
                .json({
                    error: "All fields are required. Ensure you upload media as well.",
                });
        }

        try {
            // Call the service to handle the creation of the product
            const newProduct = await ProductService.createProduct({
                name,
                description,
                price,
                categoryId,
                media,
            });

            return res.status(201).json(newProduct);
        } catch (error) {
            logger.error("Error creating product:", error);
            return res.status(500).json({ error: error.message });
        }
    },
};

module.exports = ProductController;
