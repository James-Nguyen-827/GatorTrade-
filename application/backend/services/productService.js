const { Product } = require("../models"); // Import models
const { Op } = require("sequelize"); // Import Sequelize operators

const ProductService = {
    async getAllProducts() {
        try {
            console.log("Fetching products..."); // Debug log
            const products = await Product.findAll();
            console.log("Products fetched:", products); // Log fetched data
            return products;
        } catch (error) {
            console.error("Error fetching products:", error);
            throw error; // Rethrow error to be handled by the controller
        }
    },
    async getProductsByCategoryId(categoryId) {
        try {
            console.log(`Fetching products by category id ${categoryId}...`); // Debug log
            const products = await Product.findAll({ where: { categoryId } }); // ✅ Fetch products by category
            console.log("Products fetched:", products);
            return products;
        } catch (error) {
            console.error(
                `Error fetching products for category Id = ${categoryId}`,
                error
            );
            throw error;
        }
    },

    async searchProduct(searchQuery) {
        return await Product.findAll({
            where: {
                description: {
                    [Op.like]: `%${searchQuery}%`, // ✅ Perform LIKE search
                },
            },
        });
    },
};

module.exports = ProductService;
