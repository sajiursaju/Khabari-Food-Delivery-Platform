const db = require('../config/db');

// GET /api/meals
const getMeals = async(req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT meals.*, categories.name AS category_name, categories.name_bn AS category_name_bn 
       FROM meals 
       LEFT JOIN categories ON meals.category_id = categories.id 
       ORDER BY meals.created_at DESC`
        );
        return res.status(200).json({ success: true, meals: rows });
    } catch (error) {
        console.error('Get meals error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// GET /api/meals/available
const getAvailableMeals = async(req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT meals.*, categories.name AS category_name, categories.name_bn AS category_name_bn 
       FROM meals 
       LEFT JOIN categories ON meals.category_id = categories.id 
       WHERE meals.is_available = true 
       ORDER BY meals.created_at DESC`
        );
        return res.status(200).json({ success: true, meals: rows });
    } catch (error) {
        console.error('Get available meals error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// POST /api/meals
const createMeal = async(req, res) => {
    const { category_id, name, name_bn, price, meal_time } = req.body;

    if (!category_id || !name || !name_bn || !price || !meal_time) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    try {
        const [result] = await db.query(
            `INSERT INTO meals (category_id, name, name_bn, price, meal_time, is_available) 
       VALUES (?, ?, ?, ?, ?, true)`, [category_id, name, name_bn, price, meal_time]
        );

        const [rows] = await db.query(
            `SELECT meals.*, categories.name AS category_name, categories.name_bn AS category_name_bn 
       FROM meals 
       LEFT JOIN categories ON meals.category_id = categories.id 
       WHERE meals.id = ?`, [result.insertId]
        );

        return res.status(201).json({ success: true, meal: rows[0] });
    } catch (error) {
        console.error('Create meal error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// PUT /api/meals/:id
const updateMeal = async(req, res) => {
    const { id } = req.params;
    const { category_id, name, name_bn, price, meal_time } = req.body;

    if (!category_id || !name || !name_bn || !price || !meal_time) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    try {
        await db.query(
            `UPDATE meals SET category_id = ?, name = ?, name_bn = ?, price = ?, meal_time = ? 
       WHERE id = ?`, [category_id, name, name_bn, price, meal_time, id]
        );

        const [rows] = await db.query(
            `SELECT meals.*, categories.name AS category_name, categories.name_bn AS category_name_bn 
       FROM meals 
       LEFT JOIN categories ON meals.category_id = categories.id 
       WHERE meals.id = ?`, [id]
        );

        return res.status(200).json({ success: true, meal: rows[0] });
    } catch (error) {
        console.error('Update meal error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// PATCH /api/meals/:id/availability
const toggleAvailability = async(req, res) => {
    const { id } = req.params;
    const { is_available } = req.body;

    try {
        await db.query(
            'UPDATE meals SET is_available = ? WHERE id = ?', [is_available, id]
        );

        return res.status(200).json({
            success: true,
            message: `Meal ${is_available ? 'available' : 'unavailable'}`,
        });
    } catch (error) {
        console.error('Toggle availability error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// DELETE /api/meals/:id
const deleteMeal = async(req, res) => {
    const { id } = req.params;

    try {
        await db.query('DELETE FROM meals WHERE id = ?', [id]);
        return res.status(200).json({ success: true, message: 'Meal deleted' });
    } catch (error) {
        console.error('Delete meal error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getMeals,
    getAvailableMeals,
    createMeal,
    updateMeal,
    toggleAvailability,
    deleteMeal,
};