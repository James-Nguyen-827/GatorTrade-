const { Category } = require('../models'); // Import models

const CategoryService = {
    async getAllCategories() {
        try {
            console.log('Fetching categories...');  // Debug log
            const categories = await Category.findAll();
            console.log('Categories fetched:', categories);  // Log fetched data
            return categories;
        } catch (error) {
            console.error('Error fetching categories:', error);
            throw error; // Rethrow error to be handled by the controller
        }
    }
};

module.exports = CategoryService;
