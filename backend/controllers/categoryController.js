const db = require('../config/db');

// GET /api/categories
const getCategories = async(req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM categories ORDER BY created_at ASC'
        );
        return res.status(200).json({ success: true, categories: rows });
    } catch (error) {
        console.error('Get categories error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// POST /api/categories
const createCategory = async(req, res) => {
    const { name, name_bn } = req.body;

    if (!name || !name_bn) {
        return res.status(400).json({ message: 'Name and Bengali name are required' });
    }

    try {
        const [result] = await db.query(
            'INSERT INTO categories (name, name_bn) VALUES (?, ?)', [name, name_bn]
        );

        const [rows] = await db.query(
            'SELECT * FROM categories WHERE id = ?', [result.insertId]
        );

        return res.status(201).json({ success: true, category: rows[0] });
    } catch (error) {
        console.error('Create category error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// PUT /api/categories/:id
const updateCategory = async(req, res) => {
    const { id } = req.params;
    const { name, name_bn } = req.body;

    if (!name || !name_bn) {
        return res.status(400).json({ message: 'Name and Bengali name are required' });
    }

    try {
        await db.query(
            'UPDATE categories SET name = ?, name_bn = ? WHERE id = ?', [name, name_bn, id]
        );

        const [rows] = await db.query(
            'SELECT * FROM categories WHERE id = ?', [id]
        );

        return res.status(200).json({ success: true, category: rows[0] });
    } catch (error) {
        console.error('Update category error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// DELETE /api/categories/:id
const deleteCategory = async(req, res) => {
    const { id } = req.params;

    try {
        await db.query('DELETE FROM categories WHERE id = ?', [id]);
        return res.status(200).json({ success: true, message: 'Category deleted' });
    } catch (error) {
        console.error('Delete category error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { getCategories, createCategory, updateCategory, deleteCategory };