const db = require('../config/db');

// GET /api/offers - public
const getOffers = async(req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM offers ORDER BY created_at DESC'
        );
        return res.status(200).json({ success: true, offers: rows });
    } catch (error) {
        console.error('Get offers error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// GET /api/offers/active - public
const getActiveOffers = async(req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM offers WHERE is_active = true ORDER BY created_at DESC'
        );
        return res.status(200).json({ success: true, offers: rows });
    } catch (error) {
        console.error('Get active offers error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// POST /api/offers - admin only
const createOffer = async(req, res) => {
    const { title, title_bn, description, price } = req.body;

    if (!title || !title_bn || !price) {
        return res.status(400).json({ message: 'Title, Bengali title and price are required' });
    }

    try {
        const [result] = await db.query(
            `INSERT INTO offers (title, title_bn, description, price, is_active) 
       VALUES (?, ?, ?, ?, true)`, [title, title_bn, description || null, price]
        );

        const [rows] = await db.query(
            'SELECT * FROM offers WHERE id = ?', [result.insertId]
        );

        return res.status(201).json({ success: true, offer: rows[0] });
    } catch (error) {
        console.error('Create offer error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// PUT /api/offers/:id - admin only
const updateOffer = async(req, res) => {
    const { id } = req.params;
    const { title, title_bn, description, price } = req.body;

    if (!title || !title_bn || !price) {
        return res.status(400).json({ message: 'Title, Bengali title and price are required' });
    }

    try {
        await db.query(
            `UPDATE offers SET title = ?, title_bn = ?, description = ?, price = ? 
       WHERE id = ?`, [title, title_bn, description || null, price, id]
        );

        const [rows] = await db.query(
            'SELECT * FROM offers WHERE id = ?', [id]
        );

        return res.status(200).json({ success: true, offer: rows[0] });
    } catch (error) {
        console.error('Update offer error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// PATCH /api/offers/:id/toggle - admin only
const toggleOffer = async(req, res) => {
    const { id } = req.params;
    const { is_active } = req.body;

    try {
        await db.query(
            'UPDATE offers SET is_active = ? WHERE id = ?', [is_active, id]
        );

        return res.status(200).json({
            success: true,
            message: `Offer ${is_active ? 'activated' : 'deactivated'}`,
        });
    } catch (error) {
        console.error('Toggle offer error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// DELETE /api/offers/:id - admin only
const deleteOffer = async(req, res) => {
    const { id } = req.params;

    try {
        await db.query('DELETE FROM offers WHERE id = ?', [id]);
        return res.status(200).json({ success: true, message: 'Offer deleted' });
    } catch (error) {
        console.error('Delete offer error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getOffers,
    getActiveOffers,
    createOffer,
    updateOffer,
    toggleOffer,
    deleteOffer,
};