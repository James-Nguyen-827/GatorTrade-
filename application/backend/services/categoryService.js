const { Category } = require("../models"); // Import models
const logger = require("../config/logger");

/**
 * Retrieves all categories from the database
 * @async
 * @function getAllCategories
 * @returns {Promise<Array<Model>>} Promise that resolves with an array of category objects
 * @throws {Error} If database query fails
 */
const CategoryService = {
    async getAllCategories() {
        try {
            logger.info("Fetching categories...");
            const categories = await Category.findAll();
            logger.info("Categories fetched:", categories); // Log fetched data
            return categories;
        } catch (error) {
            logger.error("Error fetching categories:", error);
            throw error; // Rethrow error to be handled by the controller
        }
    },
};

module.exports = CategoryService;
