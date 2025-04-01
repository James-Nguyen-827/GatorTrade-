const { Product } = require("../models");
const { Op } = require("sequelize");

// Default pagination values
const DEFAULT_LIMIT = 10;
const DEFAULT_OFFSET = 0;

const ProductService = {
    async getAllProducts({ limit, offset } = {}) {
        try {
            const finalLimit = limit !== undefined ? parseInt(limit) : DEFAULT_LIMIT;
            const finalOffset = offset !== undefined ? parseInt(offset) : DEFAULT_OFFSET;

            console.log(`Fetching products with limit ${finalLimit} and offset ${finalOffset}...`);

            const totalCount = await Product.count();
            const products = await Product.findAll({
                limit: finalLimit,
                offset: finalOffset,
                order: [['createdAt', 'DESC']]
            });

            return {
                data: products,
                count: products.length,
                totalCount
            };
        } catch (error) {
            console.error("Error fetching products:", error);
            throw error;
        }
    },

    async getProductsByCategoryId(categoryId, { limit, offset } = {}) {
        try {
            const finalLimit = limit !== undefined ? parseInt(limit) : DEFAULT_LIMIT;
            const finalOffset = offset !== undefined ? parseInt(offset) : DEFAULT_OFFSET;

            console.log(`Fetching products by category id ${categoryId}...`);

            const where = { categoryId };
            const totalCount = await Product.count();
            const products = await Product.findAll({
                where,
                limit: finalLimit,
                offset: finalOffset,
                order: [['createdAt', 'DESC']]
            });

            return {
                data: products,
                count: products.length,
                totalCount
            };
        } catch (error) {
            console.error(`Error fetching products for category Id = ${categoryId}`, error);
            throw error;
        }
    },

    async getProductById(id) {
        try {
            console.log(`Fetching product by id ${id}...`);
            const product = await Product.findOne({ where: { id } });
            const totalCount = await Product.count();

            return {
                data: product,
                count: product ? 1 : 0,
                totalCount
            };
        } catch (error) {
            console.error(`Error fetching product for Id = ${id}`, error);
            throw error;
        }
    },

    async searchProduct(searchQuery, { limit, offset } = {}) {
        try {
            const finalLimit = limit !== undefined ? parseInt(limit) : DEFAULT_LIMIT;
            const finalOffset = offset !== undefined ? parseInt(offset) : DEFAULT_OFFSET;

            console.log(`Searching products for "${searchQuery}"...`);

            const where = {
                [Op.or]: [
                    { description: { [Op.like]: `%${searchQuery}%` } },
                    { name: { [Op.like]: `%${searchQuery}%` } }
                ]
            };

            const totalCount = await Product.count({ where });
            const products = await Product.findAll({
                where,
                limit: finalLimit,
                offset: finalOffset,
                order: [['createdAt', 'DESC']]
            });

            return {
                data: products,
                count: products.length,
                totalCount,
                searchQuery
            };
        } catch (error) {
            console.error(`Error searching products for "${searchQuery}"`, error);
            throw error;
        }
    }
};

module.exports = ProductService;