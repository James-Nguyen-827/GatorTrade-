const { Product, Category, Media, User } = require("../models");
const { Op } = require("sequelize");
const logger = require("../config/logger");
const { DEFAULT_LIMIT, DEFAULT_OFFSET } = require("../utils/constants");
const { v4: uuidv4 } = require("uuid");
const awsService = require("../utils/awsService");

/**
 * Service layer for product-related operations
 * @namespace ProductService
 */
const ProductService = {
    /**
     * Retrieves paginated list of all products
     * @async
     * @param {Object} [pagination] Pagination options
     * @param {number} [pagination.limit] Maximum number of records to return
     * @param {number} [pagination.offset] Number of records to skip
     * @returns {Promise<Object>} Paginated product data
     * @throws {DatabaseError} If database operation fails
     */
    async getAllProducts({
        limit = DEFAULT_LIMIT,
        offset = DEFAULT_OFFSET,
        categoryId,
    } = {}) {
        try {
            logger.info(
                `Fetching products with limit ${limit} and offset ${offset}...`
            );

            const where = {};
            if (categoryId) {
                where.categoryId = categoryId;
            }

            // First get the products
            const products = await Product.findAll({
                where,
                limit: Number(limit),
                offset: Number(offset),
                order: [["createdAt", "DESC"]],
            });

            // Get related data for each product
            const enhancedProducts = await Promise.all(
                products.map(async (product) => {
                    const plainProduct = product.get({ plain: true });

                    // Get media
                    plainProduct.media = await Media.findAll({
                        where: { productId: plainProduct.id },
                        attributes: ["id", "title", "url", "type"],
                        raw: true,
                    });

                    // Get category
                    if (plainProduct.categoryId) {
                        const category = await Category.findByPk(
                            plainProduct.categoryId,
                            {
                                attributes: ["id", "name"],
                                raw: true,
                            }
                        );
                        plainProduct.category = category;
                    }

                    return plainProduct;
                })
            );

            // Get total count
            const totalCount = await Product.count();

            return {
                data: enhancedProducts,
                count: enhancedProducts.length,
                totalCount,
            };
        } catch (error) {
            logger.error("Error fetching products:", error);
            throw error;
        }
    },

    /**
     * Retrieves paginated products by category ID with proper count statistics
     * @async
     * @param {number|string} categoryId - The ID of the category to filter products
     * @param {Object} [pagination] - Pagination configuration
     * @param {number} [pagination.limit=20] - Maximum number of products to return
     * @param {number} [pagination.offset=0] - Number of products to skip
     * @returns {Promise<Object>} Object containing:
     *   - data {Array<Product>} Array of product objects
     *   - pagination {Object} Pagination metadata including:
     *     - count {number} Number of products returned in this batch
     *     - total {number} Total number of products in this category
     * @throws {DatabaseError} If the database query fails
     * @throws {ValidationError} If categoryId is invalid
     */
    async getProductsByCategoryId(categoryId, { limit, offset } = {}) {
        try {
            logger.info(`Fetching products by category id ${categoryId}...`);

            const where = { categoryId };

            // First get the products
            const products = await Product.findAll({
                where,
                limit: Number(limit),
                offset: Number(offset),
                order: [["createdAt", "DESC"]],
            });

            // Get related data for each product
            const enhancedProducts = await Promise.all(
                products.map(async (product) => {
                    const plainProduct = product.get({ plain: true });

                    // Get media
                    plainProduct.media = await Media.findAll({
                        where: { productId: plainProduct.id },
                        attributes: ["id", "url", "type"],
                        raw: true,
                    });

                    // Get category (since we're filtering by category, we know it exists)
                    const category = await Category.findByPk(
                        plainProduct.categoryId,
                        {
                            attributes: ["id", "name"],
                            raw: true,
                        }
                    );
                    plainProduct.category = category;

                    return plainProduct;
                })
            );

            // Get total count for this category
            const totalCount = await Product.count();

            return {
                data: enhancedProducts,
                count: enhancedProducts.length,
                totalCount,
            };
        } catch (error) {
            logger.error(
                `Error fetching products for category Id = ${categoryId}`,
                error
            );
            throw error;
        }
    },

    /**
     * Retrieves a single product by ID
     * @async
     * @param {number} id Product ID
     * @returns {Promise<Object>} Product data with count information
     * @throws {DatabaseError} If database operation fails
     */
    async getProductById(id) {
        try {
            logger.info(`Fetching product by id ${id}...`);

            // First get the product
            const product = await Product.findOne({ where: { id } });

            if (!product) {
                return {
                    data: null,
                    count: 0,
                    totalCount: await Product.count(),
                };
            }

            // Get related data
            const plainProduct = product.get({ plain: true });

            // Get media
            plainProduct.media = await Media.findAll({
                where: { productId: plainProduct.id },
                attributes: ["id", "title", "url", "type"],
                raw: true,
            });

            // Get category
            if (plainProduct.categoryId) {
                const category = await Category.findByPk(
                    plainProduct.categoryId,
                    {
                        attributes: ["id", "name"],
                        raw: true,
                    }
                );
                plainProduct.category = category;
            }

            const totalCount = await Product.count();

            return {
                data: plainProduct,
                count: 1,
                totalCount,
            };
        } catch (error) {
            logger.error(`Error fetching product for Id = ${id}`, error);
            throw error;
        }
    },

    /**
     * Searches products by name or description
     * @async
     * @param {string} searchQuery Search term
     * @param {Object} pagination Pagination options
     * @param {number} pagination.limit Maximum number of records to return
     * @param {number} pagination.offset Number of records to skip
     * @returns {Promise<Object>} Paginated search results
     * @throws {DatabaseError} If database operation fails
     */

    async searchProduct(searchQuery, { limit, offset, categoryId }) {
        try {
            if (!searchQuery) {
                return this.getAllProducts();
            }
            const where = {
                [Op.or]: [
                    { description: { [Op.like]: `%${searchQuery}%` } },
                    { name: { [Op.like]: `%${searchQuery}%` } },
                ],
            };

            if (categoryId) {
                where.categoryId = categoryId;
            }

            // First, get just the products
            let products = await Product.findAll({
                where,
                limit: Number(limit),
                offset: Number(offset),
                order: [["createdAt", "DESC"]],
            });

            // If no results, try searching by individual words
            if (products.length === 0) {
                const words = searchQuery.split(/\s+/).filter(Boolean);
                const wordConditions = words.map((word) => ({
                    [Op.or]: [
                        { description: { [Op.like]: `%${word}%` } },
                        { name: { [Op.like]: `%${word}%` } },
                    ],
                }));

                const wordWhere = { [Op.or]: wordConditions };
                if (categoryId) {
                    wordWhere.categoryId = categoryId;
                }

                products = await Product.findAll({
                    where: wordWhere,
                    limit: Number(limit),
                    offset: Number(offset),
                    order: [["createdAt", "DESC"]],
                });
            }

            // Now manually fetch related data for each product
            const enhancedProducts = await Promise.all(
                products.map(async (product) => {
                    const plainProduct = product.get({ plain: true });

                    // Get media
                    plainProduct.media = await Media.findAll({
                        where: { productId: plainProduct.id },
                        attributes: ["id", "title", "url", "type"],
                        raw: true,
                    });

                    // Get category
                    if (plainProduct.categoryId) {
                        const category = await Category.findByPk(
                            plainProduct.categoryId,
                            {
                                attributes: ["id", "name"],
                                raw: true,
                            }
                        );
                        plainProduct.category = category;
                    }

                    return plainProduct;
                })
            );

            // Get total count (without includes for performance)
            const totalCount = await Product.count();

            return {
                data: enhancedProducts,
                count: enhancedProducts.length,
                totalCount,
                searchQuery,
            };
        } catch (error) {
            logger.error(`Error searching products:`, error);
            throw error;
        }
    },

    /**
     * Create a product and associated media files
     *
     * @param {Object} productData - Product and media details
     * @returns {Object} - Created product
     */

    async createProduct({
        name,
        description,
        price,
        categoryId,
        userId,
        media,
    }) {
        try {
            logger.info(`📦 Starting product creation for: ${name}`);

            // Validate user
            const user = await User.findByPk(userId);
            if (!user) throw new Error("User not found for userId " + userId);

            // Validate category
            const category = await Category.findByPk(categoryId);
            if (!category)
                throw new Error(
                    "Category not found for categoryId " + categoryId
                );

            // Pre-generate media IDs
            const mediaWithIds = media.map((file) => ({
                id: uuidv4(),
                ...file,
            }));

            // Upload to S3 using media ID as key
            const uploadedMedia = await Promise.all(
                mediaWithIds.map((file) =>
                    awsService
                        .uploadFileToS3({
                            file: file.buffer, // assuming file.buffer comes from multer or similar
                            key: `product-media/${file.id}`,
                            contentType: file.mimetype,
                        })
                        .then((url) => ({
                            id: file.id,
                            title: file.title,
                            resolution: file.resolution,
                            url,
                            type: file.type,
                        }))
                )
            );

            // Create product
            const product = await Product.create({
                name,
                description,
                price,
                categoryId,
                userId,
                status: "Pending",
            });

            // Save media with IDs and URLs
            await Media.bulkCreate(
                uploadedMedia.map((media) => ({
                    id: media.id,
                    productId: product.id,
                    title: media.title,
                    resolution: media.resolution,
                    url: media.url,
                    type: media.type,
                }))
            );

            logger.info(
                `✅ Product and media saved successfully with productId: ${product.id}`
            );
            return product;
        } catch (error) {
            logger.error(`❌ Product creation failed: ${error.message}`);
            throw new Error(error.message);
        }
    },
};

module.exports = ProductService;
