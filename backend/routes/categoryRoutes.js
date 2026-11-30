const express = require('express');
const router = express.Router();
const {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory,
} = require('../controllers/categoryController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// GET /api/categories - public
router.get('/', getCategories);

// POST /api/categories - admin only
router.post('/', protect, adminOnly, createCategory);

// PUT /api/categories/:id - admin only
router.put('/:id', protect, adminOnly, updateCategory);

// DELETE /api/categories/:id - admin only
router.delete('/:id', protect, adminOnly, deleteCategory);

module.exports = router;