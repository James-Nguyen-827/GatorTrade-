const { Product } = require("../models");
const { Op } = require("sequelize");

const ProductService = {
    async getAllProducts({ limit = DEFAULT_LIMIT, offset = DEFAULT_OFFSET } = {}) {
        try {
            console.log(`Fetching products with limit ${limit} and offset ${offset}...`);

            const totalCount = await Product.count();
            const products = await Product.findAll({
                limit: limit,
                offset: offset,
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

    async getProductsByCategoryId(categoryId, { limit = DEFAULT_LIMIT, offset = DEFAULT_OFFSET } = {}) {
        try {

            console.log(`Fetching products by category id ${categoryId}...`);

            const where = { categoryId };
            const totalCount = await Product.count();
            const products = await Product.findAll({
                where,
                limit: limit,
                offset: offset,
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

    async searchProduct(searchQuery,   { limit = DEFAULT_LIMIT, offset = DEFAULT_OFFSET }) {
        try {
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
                limit: limit,
                offset: offset,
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