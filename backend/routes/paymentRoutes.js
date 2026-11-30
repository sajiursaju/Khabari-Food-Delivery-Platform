const express = require('express');
const router = express.Router();
const {
    getPayments,
    createPayment,
    updatePaymentStatus,
    getPaymentSettings,
    updatePaymentSettings,
} = require('../controllers/paymentController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// GET /api/payments
router.get('/', protect, getPayments);

// POST /api/payments - user submits payment
router.post('/', protect, createPayment);

// PATCH /api/payments/:id/status - admin only
router.patch('/:id/status', protect, adminOnly, updatePaymentStatus);

// GET /api/payments/settings - public
router.get('/settings', getPaymentSettings);

// PUT /api/payments/settings/:id - admin only
router.put('/settings/:id', protect, adminOnly, updatePaymentSettings);

module.exports = router;