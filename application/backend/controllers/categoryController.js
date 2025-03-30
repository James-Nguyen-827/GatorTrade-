// controllers/categoryController.js
const categoryService = require('../services/categoryService');

const CategoryController = {
    async getAllCategories(req, res) {
        const categories = await categoryService.getAllCategories();
        res.json(categories);
    }
};

module.exports = CategoryController;