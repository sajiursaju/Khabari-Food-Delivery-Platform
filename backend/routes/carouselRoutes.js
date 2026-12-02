const express = require('express');
const router = express.Router();

const {
    getActiveSlides,
    getAllSlides,
    createSlide,
    updateSlide,
    toggleSlide,
    reorderSlides,
    deleteSlide
} = require('../controllers/carouselController');

const { protect, adminOnly } = require('../middleware/authMiddleware');
const upload = require('../middleware/carouselUpload');

// Public: active slides for homepage
router.get('/active', getActiveSlides);

// Admin: manage carousel slides
router.get('/', protect, adminOnly, getAllSlides);
router.post('/', protect, adminOnly, upload.single('image'), createSlide);
router.put('/:id', protect, adminOnly, upload.single('image'), updateSlide);
router.patch('/reorder', protect, adminOnly, reorderSlides);
router.patch('/:id/toggle', protect, adminOnly, toggleSlide);
router.delete('/:id', protect, adminOnly, deleteSlide);

module.exports = router;