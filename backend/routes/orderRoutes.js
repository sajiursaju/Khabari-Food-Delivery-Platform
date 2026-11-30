const express = require('express');
const router = express.Router();
const {
    getOrders,
    createOrder,
    updateOrderStatus,
} = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// GET /api/orders
router.get('/', protect, getOrders);

// POST /api/orders
router.post('/', protect, createOrder);

// PATCH /api/orders/:id/status - admin only
router.patch('/:id/status', protect, adminOnly, updateOrderStatus);

module.exports = router;