const express = require('express');
const router = express.Router();
const {
    getOffers,
    getActiveOffers,
    createOffer,
    updateOffer,
    toggleOffer,
    deleteOffer,
} = require('../controllers/offerController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// GET /api/offers - admin only
router.get('/', protect, adminOnly, getOffers);

// GET /api/offers/active - public
router.get('/active', getActiveOffers);

// POST /api/offers - admin only
router.post('/', protect, adminOnly, createOffer);

// PUT /api/offers/:id - admin only
router.put('/:id', protect, adminOnly, updateOffer);

// PATCH /api/offers/:id/toggle - admin only
router.patch('/:id/toggle', protect, adminOnly, toggleOffer);

// DELETE /api/offers/:id - admin only
router.delete('/:id', protect, adminOnly, deleteOffer);

module.exports = router;