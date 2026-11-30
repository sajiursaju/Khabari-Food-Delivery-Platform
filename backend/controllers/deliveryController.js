const db = require('../config/db');

// GET /api/delivery - public
const getDeliveryCharges = async(req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM delivery_charges ORDER BY created_at ASC'
        );
        return res.status(200).json({ success: true, charges: rows });
    } catch (error) {
        console.error('Get delivery charges error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// PUT /api/delivery/:id - admin only
const updateDeliveryCharge = async(req, res) => {
    const { id } = req.params;
    const { charge } = req.body;

    if (!charge) {
        return res.status(400).json({ message: 'Charge amount is required' });
    }

    try {
        await db.query(
            'UPDATE delivery_charges SET charge = ? WHERE id = ?', [charge, id]
        );

        const [rows] = await db.query(
            'SELECT * FROM delivery_charges WHERE id = ?', [id]
        );

        return res.status(200).json({ success: true, charge: rows[0] });
    } catch (error) {
        console.error('Update delivery charge error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// POST /api/delivery - admin only
const createDeliveryCharge = async(req, res) => {
    const { area_name, area_name_bn, charge } = req.body;

    if (!area_name || !area_name_bn || !charge) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    try {
        const [result] = await db.query(
            `INSERT INTO delivery_charges (area_name, area_name_bn, charge) 
       VALUES (?, ?, ?)`, [area_name, area_name_bn, charge]
        );

        const [rows] = await db.query(
            'SELECT * FROM delivery_charges WHERE id = ?', [result.insertId]
        );

        return res.status(201).json({ success: true, charge: rows[0] });
    } catch (error) {
        console.error('Create delivery charge error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// DELETE /api/delivery/:id - admin only
const deleteDeliveryCharge = async(req, res) => {
    const { id } = req.params;

    try {
        await db.query('DELETE FROM delivery_charges WHERE id = ?', [id]);
        return res.status(200).json({ success: true, message: 'Delivery charge deleted' });
    } catch (error) {
        console.error('Delete delivery charge error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getDeliveryCharges,
    updateDeliveryCharge,
    createDeliveryCharge,
    deleteDeliveryCharge,
};