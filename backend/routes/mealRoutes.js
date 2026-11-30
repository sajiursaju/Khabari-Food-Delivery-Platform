const express = require('express');
const router = express.Router();
const {
    getMeals,
    getAvailableMeals,
    createMeal,
    updateMeal,
    toggleAvailability,
    deleteMeal,
} = require('../controllers/mealController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// GET /api/meals - admin only
router.get('/', protect, adminOnly, getMeals);

// GET /api/meals/available - public
router.get('/available', getAvailableMeals);

// POST /api/meals - admin only
router.post('/', protect, adminOnly, createMeal);

// PUT /api/meals/:id - admin only
router.put('/:id', protect, adminOnly, updateMeal);

// PATCH /api/meals/:id/availability - admin only
router.patch('/:id/availability', protect, adminOnly, toggleAvailability);

// DELETE /api/meals/:id - admin only
router.delete('/:id', protect, adminOnly, deleteMeal);

module.exports = router;