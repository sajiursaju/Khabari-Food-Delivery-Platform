const db = require('../config/db');

// GET /api/orders - admin gets all, user gets own
const getOrders = async(req, res) => {
    try {
        let rows;

        if (req.user.role === 'admin') {
            [rows] = await db.query(
                `SELECT orders.*, 
          users.name AS user_name, 
          users.phone AS user_phone,
          meals.name AS meal_name,
          meals.name_bn AS meal_name_bn
         FROM orders
         LEFT JOIN users ON orders.user_id = users.id
         LEFT JOIN meals ON orders.meal_id = meals.id
         ORDER BY orders.created_at DESC`
            );
        } else {
            [rows] = await db.query(
                `SELECT orders.*,
          meals.name AS meal_name,
          meals.name_bn AS meal_name_bn
         FROM orders
         LEFT JOIN meals ON orders.meal_id = meals.id
         WHERE orders.user_id = ?
         ORDER BY orders.created_at DESC`, [req.user.id]
            );
        }

        return res.status(200).json({ success: true, orders: rows });
    } catch (error) {
        console.error('Get orders error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// POST /api/orders
const createOrder = async(req, res) => {
    const { meal_id, quantity, payment_method, order_date } = req.body;

    if (!meal_id || !quantity || !payment_method || !order_date) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    try {
        // Get meal price
        const [meals] = await db.query(
            'SELECT * FROM meals WHERE id = ? AND is_available = true', [meal_id]
        );

        if (meals.length === 0) {
            return res.status(404).json({ message: 'Meal not available' });
        }

        const meal = meals[0];

        // Get user area for delivery charge
        const [users] = await db.query(
            'SELECT * FROM users WHERE id = ?', [req.user.id]
        );

        const user = users[0];

        // Get delivery charge based on area
        const [charges] = await db.query(
            'SELECT * FROM delivery_charges WHERE area_name = ?', [user.area || 'Mohammadpur']
        );

        const deliveryCharge = charges.length > 0 ? charges[0].charge : 20.00;
        const totalPrice = meal.price * quantity;

        // If wallet payment check balance
        if (payment_method === 'wallet') {
            if (user.balance < totalPrice + deliveryCharge) {
                return res.status(400).json({ message: 'Insufficient wallet balance' });
            }

            // Deduct balance
            await db.query(
                'UPDATE users SET balance = balance - ? WHERE id = ?', [totalPrice + deliveryCharge, req.user.id]
            );
        }

        const [result] = await db.query(
            `INSERT INTO orders 
       (user_id, meal_id, quantity, total_price, delivery_charge, payment_method, status, order_date) 
       VALUES (?, ?, ?, ?, ?, ?, 'pending', ?)`, [req.user.id, meal_id, quantity, totalPrice, deliveryCharge, payment_method, order_date]
        );

        return res.status(201).json({
            success: true,
            message: 'Order placed successfully',
            order_id: result.insertId,
        });
    } catch (error) {
        console.error('Create order error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// PATCH /api/orders/:id/status - admin only
const updateOrderStatus = async(req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
        return res.status(400).json({ message: 'Status is required' });
    }

    try {
        await db.query(
            'UPDATE orders SET status = ? WHERE id = ?', [status, id]
        );

        return res.status(200).json({
            success: true,
            message: 'Order status updated',
        });
    } catch (error) {
        console.error('Update order status error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { getOrders, createOrder, updateOrderStatus };