const db = require('../config/db');
const fs = require('fs');
const path = require('path');

// Delete an uploaded carousel image
const deleteImage = (imageUrl) => {
    if (!imageUrl) return;

    const filename = path.basename(imageUrl);
    const imagePath = path.join(__dirname, '../uploads/carousel', filename);

    if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
    }
};

// Get active slides for public homepage
const getActiveSlides = async(req, res) => {
    try {
        const [slides] = await db.query(
            `SELECT * FROM carousel_slides
             WHERE is_active = 1
             ORDER BY sort_order ASC, id DESC`
        );

        res.json(slides);
    } catch (error) {
        console.error('Get active slides error:', error);
        res.status(500).json({
            message: 'Failed to load carousel slides'
        });
    }
};

// Get all slides for admin
const getAllSlides = async(req, res) => {
    try {
        const [slides] = await db.query(
            `SELECT * FROM carousel_slides
             ORDER BY sort_order ASC, id DESC`
        );

        res.json(slides);
    } catch (error) {
        console.error('Get all slides error:', error);
        res.status(500).json({
            message: 'Failed to load carousel slides'
        });
    }
};

// Create a new slide
const createSlide = async(req, res) => {
    try {
        const {
            title,
            title_bn,
            description,
            description_bn,
            button_text,
            button_text_bn,
            button_url,
            sort_order
        } = req.body;

        if (!title || !req.file) {
            if (req.file) {
                deleteImage(req.file.filename);
            }

            return res.status(400).json({
                message: 'Title and image are required'
            });
        }

        const imageUrl = `/uploads/carousel/${req.file.filename}`;

        const [result] = await db.query(
            `INSERT INTO carousel_slides
            (
                title,
                title_bn,
                description,
                description_bn,
                image_url,
                button_text,
                button_text_bn,
                button_url,
                sort_order
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
                title,
                title_bn || null,
                description || null,
                description_bn || null,
                imageUrl,
                button_text || null,
                button_text_bn || null,
                button_url || null,
                Number(sort_order) || 0
            ]
        );

        res.status(201).json({
            message: 'Carousel slide created successfully',
            id: result.insertId,
            image_url: imageUrl
        });

    } catch (error) {
        if (req.file) {
            deleteImage(req.file.filename);
        }

        console.error('Create slide error:', error);

        res.status(500).json({
            message: 'Failed to create slide'
        });
    }
};

// Update an existing slide
const updateSlide = async(req, res) => {
    try {
        const { id } = req.params;

        const {
            title,
            title_bn,
            description,
            description_bn,
            button_text,
            button_text_bn,
            button_url,
            is_active,
            sort_order
        } = req.body;

        const [rows] = await db.query(
            'SELECT * FROM carousel_slides WHERE id = ?', [id]
        );

        if (!rows.length) {
            if (req.file) {
                deleteImage(req.file.filename);
            }

            return res.status(404).json({
                message: 'Slide not found'
            });
        }

        const oldSlide = rows[0];

        const imageUrl = req.file ?
            `/uploads/carousel/${req.file.filename}` :
            oldSlide.image_url;

        await db.query(
            `UPDATE carousel_slides SET
                title = ?,
                title_bn = ?,
                description = ?,
                description_bn = ?,
                image_url = ?,
                button_text = ?,
                button_text_bn = ?,
                button_url = ?,
                is_active = ?,
                sort_order = ?
            WHERE id = ?`, [
                title ?? oldSlide.title,
                title_bn ?? oldSlide.title_bn,
                description ?? oldSlide.description,
                description_bn ?? oldSlide.description_bn,
                imageUrl,
                button_text ?? oldSlide.button_text,
                button_text_bn ?? oldSlide.button_text_bn,
                button_url ?? oldSlide.button_url,
                is_active === undefined ?
                oldSlide.is_active :
                Number(is_active),
                sort_order === undefined ?
                oldSlide.sort_order :
                Number(sort_order),
                id
            ]
        );

        // Delete old image only after successful database update
        if (req.file) {
            deleteImage(oldSlide.image_url);
        }

        res.json({
            message: 'Slide updated successfully'
        });

    } catch (error) {
        if (req.file) {
            deleteImage(req.file.filename);
        }

        console.error('Update slide error:', error);

        res.status(500).json({
            message: 'Failed to update slide'
        });
    }
};

// Activate or deactivate a slide
const toggleSlide = async(req, res) => {
    try {
        const [result] = await db.query(
            `UPDATE carousel_slides
             SET is_active = NOT is_active
             WHERE id = ?`, [req.params.id]
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                message: 'Slide not found'
            });
        }

        res.json({
            message: 'Slide status changed successfully'
        });

    } catch (error) {
        console.error('Toggle slide error:', error);

        res.status(500).json({
            message: 'Failed to change slide status'
        });
    }
};

// Reorder slides
const reorderSlides = async(req, res) => {
    try {
        const { slides } = req.body;

        if (!Array.isArray(slides)) {
            return res.status(400).json({
                message: 'Invalid slide order'
            });
        }

        for (const slide of slides) {
            if (!Number.isInteger(Number(slide.id)) ||
                !Number.isFinite(Number(slide.sort_order))
            ) {
                return res.status(400).json({
                    message: 'Invalid slide information'
                });
            }

            await db.query(
                `UPDATE carousel_slides
                 SET sort_order = ?
                 WHERE id = ?`, [
                    Number(slide.sort_order),
                    Number(slide.id)
                ]
            );
        }

        res.json({
            message: 'Slides reordered successfully'
        });

    } catch (error) {
        console.error('Reorder slides error:', error);

        res.status(500).json({
            message: 'Failed to reorder slides'
        });
    }
};

// Delete a slide
const deleteSlide = async(req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT image_url FROM carousel_slides WHERE id = ?', [req.params.id]
        );

        if (!rows.length) {
            return res.status(404).json({
                message: 'Slide not found'
            });
        }

        await db.query(
            'DELETE FROM carousel_slides WHERE id = ?', [req.params.id]
        );

        deleteImage(rows[0].image_url);

        res.json({
            message: 'Slide deleted successfully'
        });

    } catch (error) {
        console.error('Delete slide error:', error);

        res.status(500).json({
            message: 'Failed to delete slide'
        });
    }
};

module.exports = {
    getActiveSlides,
    getAllSlides,
    createSlide,
    updateSlide,
    toggleSlide,
    reorderSlides,
    deleteSlide
};
