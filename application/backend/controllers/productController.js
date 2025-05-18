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
     * Get products by user ID with pagination support
     * @param {Object} req - Express request object with userId parameter
     * @param {Object} res - Express response object
     * @returns {Promise<void>} - Returns a JSON array of products in the specified category or error message
     */
    async getProductsByUserId(req, res) {
        try {
            const userId = req.params.userId;
            const { limit = DEFAULT_LIMIT, offset = DEFAULT_OFFSET } =
                req.query;
            const products = await productService.getProductsByUserId(userId, {
                limit: parseInt(limit),
                offset: parseInt(offset),
            });
            res.json(products);
        } catch (error) {
            logger.error("Error fetching products by user:", error);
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
     * GET /api/products/status/:status
     * Example: /api/products/status/Approved?limit=10&offset=20
     */
    async getProductsByStatus(req, res, next) {
        const { status } = req.params;
        const { limit, offset } = req.query;

        // ✅ Basic validation
        const allowed = ["Pending", "Approved", "Rejected"];
        if (!allowed.includes(status)) {
            return next(
                createError(
                    400,
                    `Invalid status: '${status}'. Allowed: ${allowed.join(", ")}`
                )
            );
        }

        try {
            const products = await productService.getProductsByStatus(status, {
                limit: Number(limit) || undefined,
                offset: Number(offset) || undefined,
            });

            res.json({ success: true, count: products.length, data: products });
        } catch (err) {
            next(err); // handled by global error middleware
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
        const { name, description, price, categoryId, userId } = req.body;

        // const media_files = media.file; // Files uploaded via 'media' field
        const media = req.files;

        // Validate required fields
        if (
            !name ||
            !description ||
            !price ||
            !userId ||
            !categoryId ||
            !media ||
            media.length === 0
        ) {
            return res.status(400).json({
                error: "All fields are required. Ensure you upload media as well.",
            });
        }

        try {
            // Call the service to handle the creation of the product
            const newProduct = await productService.createProduct({
                name,
                description,
                price,
                categoryId,
                userId,
                media,
            });

            return res.status(201).json(newProduct);
        } catch (error) {
            logger.error("Error creating product:", error);
            return res.status(500).json({ error: error.message });
        }
    },

    /**
     * Controller: Handles HTTP DELETE request to remove a product and its media.
     *
     * Route: DELETE /products/:productId
     *
     * Calls the service layer to:
     * - Validate the product ID
     * - Delete all associated media and the product itself
     *
     * @param {object} req - Express request object
     * @param {object} res - Express response object
     * @returns {object} HTTP 200 on success, or 400/500 on failure
     */
    async deleteProductById(req, res) {
        const { productId } = req.params;

        try {
            if (!productId) {
                return res
                    .status(400)
                    .json({ error: "Product ID is required" });
            }

            await productService.deleteProductById(productId);

            return res.status(200).json({
                message: `Product with ID ${productId} deleted successfully.`,
            });
        } catch (error) {
            logger.error(`Controller Error: ${error.message}`);
            return res.status(500).json({
                error: "Failed to delete product",
                details: error.message,
            });
        }
    },
};

module.exports = ProductController;
