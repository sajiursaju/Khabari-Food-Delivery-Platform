const express = require('express');
const router = express.Router();
const {
    getDeliveryCharges,
    updateDeliveryCharge,
    createDeliveryCharge,
    deleteDeliveryCharge,
} = require('../controllers/deliveryController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// GET /api/delivery - public
router.get('/', getDeliveryCharges);

// POST /api/delivery - admin only
router.post('/', protect, adminOnly, createDeliveryCharge);

// PUT /api/delivery/:id - admin only
router.put('/:id', protect, adminOnly, updateDeliveryCharge);

// DELETE /api/delivery/:id - admin only
router.delete('/:id', protect, adminOnly, deleteDeliveryCharge);

module.exports = router;