const { Product, Category, Media, User } = require("../models");
const { sequelize } = require("../models"); // Import the sequelize instance from models
const { Op } = require("sequelize");
const logger = require("../config/logger");
const { DEFAULT_LIMIT, DEFAULT_OFFSET } = require("../utils/constants");
const { v4: uuidv4 } = require("uuid");
const awsService = require("../utils/awsService");
const sharp = require("sharp");
const ffmpeg = require("fluent-ffmpeg"); // Install this for video resolution extraction
const streamifier = require("streamifier"); // Install this to convert buffer to stream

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
     * Fetches all products belonging to a specific user, with optional pagination.
     * Enhances each product with its associated media and category information.
     *
     * @param {string|number} userId - ID of the user whose products are to be fetched
     * @param {Object} options - Pagination options
     * @param {number} [options.limit] - Maximum number of products to return
     * @param {number} [options.offset] - Number of products to skip for pagination
     * @returns {Object} An object containing the product data, current page count, and total product count
     */
    async getProductsByUserId(userId, { limit, offset } = {}) {
        try {
            logger.info(`Fetching products by user id ${userId}...`);

            const where = { userId };

            // Fetch products with pagination and sort by creation date (newest first)
            const products = await Product.findAll({
                where,
                limit: Number(limit),
                offset: Number(offset),
                order: [["createdAt", "DESC"]],
            });

            // Enhance each product with associated media and category data
            const enhancedProducts = await Promise.all(
                products.map(async (product) => {
                    // Convert Sequelize model instance to plain JS object
                    const plainProduct = product.get({ plain: true });

                    // Fetch all media files linked to this product
                    plainProduct.media = await Media.findAll({
                        where: { productId: plainProduct.id },
                        attributes: ["id", "url", "type"],
                        raw: true,
                    });

                    // Fetch the category the product belongs to
                    plainProduct.category = await Category.findByPk(
                        plainProduct.categoryId,
                        {
                            attributes: ["id", "name"],
                            raw: true,
                        }
                    );

                    return plainProduct;
                })
            );

            // Count total number of products this user has (for pagination)
            const totalCount = await Product.count({ where });

            return {
                data: enhancedProducts, // Paginated + enriched product list
                count: enhancedProducts.length, // Number of products returned in this call
                totalCount, // Total products owned by user
            };
        } catch (error) {
            logger.error(
                `Error fetching products for userId = ${userId}`,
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
     * Fetch products filtered by status.
     * @param {("Pending"|"Approved"|"Rejected")} status
     * @param {{ limit?: number, offset?: number }} pagination
     * @returns {Promise<Product[]>}
     */
    async getProductsByStatus(status, { limit = 20, offset = 0 } = {}) {
        try {
            logger.info(
                `🛒 Fetching products with status='${status}' (limit=${limit}, offset=${offset})`
            );

            const products = await Product.findAll({
                where: { status }, // filter by status
                order: [["createdAt", "DESC"]],
                limit,
                offset,
                attributes: [
                    "id",
                    "name",
                    "description", // include full description; trim in controller
                    "price",
                    "status",
                    "createdAt",
                ],
                include: [
                    {
                        model: Media, // grab thumbnail if present
                        attributes: ["id", "url", "type"],
                        limit: 1, // optional: only first media item (thumbnail)
                    },
                    {
                        model: Category,
                        attributes: ["id", "name"],
                    },
                ],
            });

            logger.info(`✅ Retrieved ${products.length} products`);
            return products;
        } catch (error) {
            logger.error("❌ Error fetching products by status:", error);
            throw error; // bubble up for controller to handle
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
        const transaction = await sequelize.transaction();
        try {
            logger.info(`📦 Starting product creation for: ${name}`);

            // Validate user and category
            const user = await User.findByPk(userId);
            if (!user) throw new Error("User not found for userId " + userId);

            const category = await Category.findByPk(categoryId);
            if (!category)
                throw new Error(
                    "Category not found for categoryId " + categoryId
                );

            // Step 1: Create product
            const product = await Product.create(
                {
                    name,
                    description,
                    price,
                    categoryId,
                    userId,
                    status: "Pending",
                },
                { transaction }
            );

            const uploadedMedia = [];

            // Step 2: For each media, insert DB record first (to get mediaId), then upload to S3
            for (const file of media) {
                let resolution = null;
                const fileType = file.mimetype.includes("image")
                    ? "Photo"
                    : "Video";

                if (fileType === "Photo") {
                    // Handle image resolution using sharp
                    const metadata = await sharp(file.buffer).metadata();
                    resolution = `${metadata.width}x${metadata.height}`;
                } else if (fileType === "Video") {
                    // Handle video resolution using ffmpeg (e.g., for MP4)
                    resolution = await new Promise((resolve, reject) => {
                        // Convert the buffer to a readable stream
                        const videoStream = streamifier.createReadStream(
                            file.buffer
                        );

                        ffmpeg()
                            .input(videoStream) // Pass the stream to ffmpeg
                            .inputFormat("mp4") // Specify the format (e.g., MP4)
                            .ffprobe((err, metadata) => {
                                if (err) return reject(err);
                                const videoStream = metadata.streams.find(
                                    (stream) => stream.codec_type === "video"
                                );
                                resolve(
                                    `${videoStream.width}x${videoStream.height}`
                                );
                            });
                    });
                }

                // Insert empty media record to get auto-incremented ID
                const mediaRecord = await Media.create(
                    {
                        productId: product.id,
                        title: file.originalname,
                        resolution,
                        url: "", // Temporary placeholder
                        type: fileType,
                    },
                    { transaction }
                );

                // Step 3: Upload to S3 with proper key
                const s3Key = `Product ID - ${product.id}/Media ID- ${mediaRecord.id}__${file.originalname}`;
                const url = await awsService.uploadFileToS3({
                    file: file.buffer,
                    key: s3Key,
                    contentType: file.mimetype,
                });

                // Step 4: Update media record with URL
                mediaRecord.url = url;
                await mediaRecord.save({ transaction });

                uploadedMedia.push(mediaRecord);
            }

            await transaction.commit();
            logger.info(
                `✅ Product and media saved successfully with productId: ${product.id}`
            );
            return product;
        } catch (error) {
            await transaction.rollback();
            logger.error(`❌ Product creation failed: ${error.message}`);
            throw new Error(error.message);
        }
    },

    /**
     * Deletes a product and all its associated media from the database and S3.
     *
     * This includes:
     * - Verifying the product exists
     * - Fetching all media related to the product
     * - Deleting media files from S3
     * - Removing media records from the database
     * - Finally, deleting the product record
     *
     * @param {number} productId - The ID of the product to be deleted
     * @throws {Error} If the product is not found or any operation fails
     */
    async deleteProductById(productId) {
        const transaction = await sequelize.transaction();
        try {
            logger.info(`🗑️ Starting product deletion for ID: ${productId}`);

            // Step 1: Check if the product exists
            const product = await Product.findByPk(productId, { transaction });
            if (!product) {
                throw new Error(`Product not found with ID: ${productId}`);
            }

            // Step 2: Get all associated media for the product
            const mediaList = await Media.findAll({
                where: { productId },
                transaction,
            });

            // Step 3: Delete each media from S3 and database
            for (const media of mediaList) {
                const s3Key = `Product ID - ${product.id}/Media ID- ${media.id}__${media.title}`;

                // Delete file from S3
                await awsService.deleteFileFromS3(s3Key);

                // Delete media record
                await media.destroy({ transaction });
            }

            // Step 4: Delete the product
            await product.destroy({ transaction });

            await transaction.commit();
            logger.info(
                `✅ Product and all media deleted for ID: ${productId}`
            );
        } catch (error) {
            await transaction.rollback();
            logger.error(`❌ Failed to delete product: ${error.message}`);
            throw new Error(error.message);
        }
    },
};

module.exports = ProductService;
