const db = require('../config/db');

// GET /api/payments - admin gets all, user gets own
const getPayments = async(req, res) => {
    try {
        let rows;

        if (req.user.role === 'admin') {
            [rows] = await db.query(
                `SELECT payments.*,
          users.name AS user_name,
          users.phone AS user_phone
         FROM payments
         LEFT JOIN users ON payments.user_id = users.id
         ORDER BY payments.created_at DESC`
            );
        } else {
            [rows] = await db.query(
                `SELECT * FROM payments 
         WHERE user_id = ? 
         ORDER BY created_at DESC`, [req.user.id]
            );
        }

        return res.status(200).json({ success: true, payments: rows });
    } catch (error) {
        console.error('Get payments error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// POST /api/payments - user submits payment
const createPayment = async(req, res) => {
    const { amount, method, transaction_id } = req.body;

    if (!amount || !method || !transaction_id) {
        return res.status(400).json({ message: 'Amount, method and transaction ID are required' });
    }

    try {
        // Check if transaction ID already used
        const [existing] = await db.query(
            'SELECT id FROM payments WHERE transaction_id = ?', [transaction_id]
        );

        if (existing.length > 0) {
            return res.status(400).json({ message: 'Transaction ID already used' });
        }

        const [result] = await db.query(
            `INSERT INTO payments (user_id, amount, method, transaction_id, status) 
       VALUES (?, ?, ?, ?, 'pending')`, [req.user.id, amount, method, transaction_id]
        );

        return res.status(201).json({
            success: true,
            message: 'Payment submitted. Waiting for admin confirmation.',
            payment_id: result.insertId,
        });
    } catch (error) {
        console.error('Create payment error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// PATCH /api/payments/:id/status - admin only
const updatePaymentStatus = async(req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
        return res.status(400).json({ message: 'Status is required' });
    }

    try {
        // Get payment details
        const [payments] = await db.query(
            'SELECT * FROM payments WHERE id = ?', [id]
        );

        if (payments.length === 0) {
            return res.status(404).json({ message: 'Payment not found' });
        }

        const payment = payments[0];

        // If confirmed add balance to user
        if (status === 'confirmed' && payment.status !== 'confirmed') {
            await db.query(
                'UPDATE users SET balance = balance + ? WHERE id = ?', [payment.amount, payment.user_id]
            );
        }

        // If rejecting a previously confirmed payment deduct balance
        if (status === 'rejected' && payment.status === 'confirmed') {
            await db.query(
                'UPDATE users SET balance = balance - ? WHERE id = ?', [payment.amount, payment.user_id]
            );
        }

        await db.query(
            'UPDATE payments SET status = ? WHERE id = ?', [status, id]
        );

        return res.status(200).json({
            success: true,
            message: `Payment ${status}`,
        });
    } catch (error) {
        console.error('Update payment status error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// GET /api/payments/settings - get bkash/nagad numbers
const getPaymentSettings = async(req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM payment_settings WHERE is_active = true'
        );
        return res.status(200).json({ success: true, settings: rows });
    } catch (error) {
        console.error('Get payment settings error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// PUT /api/payments/settings/:id - admin updates bkash/nagad number
const updatePaymentSettings = async(req, res) => {
    const { id } = req.params;
    const { number } = req.body;

    if (!number) {
        return res.status(400).json({ message: 'Number is required' });
    }

    try {
        await db.query(
            'UPDATE payment_settings SET number = ? WHERE id = ?', [number, id]
        );

        return res.status(200).json({
            success: true,
            message: 'Payment number updated',
        });
    } catch (error) {
        console.error('Update payment settings error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getPayments,
    createPayment,
    updatePaymentStatus,
    getPaymentSettings,
    updatePaymentSettings,
};