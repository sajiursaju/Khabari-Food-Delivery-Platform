const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const generateToken = (user) => {
    return jwt.sign({
            id: user.id,
            name: user.name,
            phone: user.phone,
            role: user.role,
            balance: user.balance,
            area: user.area,
        },
        process.env.JWT_SECRET, { expiresIn: '7d' }
    );
};

// POST /api/auth/register
const register = async(req, res) => {
    const { name, phone, password, area } = req.body;

    if (!name || !phone || !password) {
        return res.status(400).json({ message: 'Name, phone and password are required' });
    }

    try {
        const [existing] = await db.query(
            'SELECT id FROM users WHERE phone = ?', [phone]
        );

        if (existing.length > 0) {
            return res.status(400).json({ message: 'Phone number already registered' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const [result] = await db.query(
            'INSERT INTO users (name, phone, password, role, balance, area) VALUES (?, ?, ?, "user", 0.00, ?)', [name, phone, hashedPassword, area || null]
        );

        const [rows] = await db.query(
            'SELECT * FROM users WHERE id = ?', [result.insertId]
        );

        const user = rows[0];
        const token = generateToken(user);

        return res.status(201).json({
            success: true,
            token,
            user: {
                id: user.id,
                name: user.name,
                phone: user.phone,
                role: user.role,
                balance: user.balance,
                area: user.area,
            },
        });
    } catch (error) {
        console.error('Register error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// POST /api/auth/login
const login = async(req, res) => {
    const { phone, password } = req.body;

    if (!phone || !password) {
        return res.status(400).json({ message: 'Phone and password are required' });
    }

    try {
        const [rows] = await db.query(
            'SELECT * FROM users WHERE phone = ?', [phone]
        );

        if (rows.length === 0) {
            return res.status(401).json({ message: 'Invalid phone or password' });
        }

        const user = rows[0];

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid phone or password' });
        }

        const token = generateToken(user);

        return res.status(200).json({
            success: true,
            token,
            user: {
                id: user.id,
                name: user.name,
                phone: user.phone,
                role: user.role,
                balance: user.balance,
                area: user.area,
            },
        });
    } catch (error) {
        console.error('Login error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// GET /api/auth/me
const getMe = async(req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT id, name, phone, role, balance, area, created_at FROM users WHERE id = ?', [req.user.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }

        return res.status(200).json({ success: true, user: rows[0] });
    } catch (error) {
        console.error('Get me error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { register, login, getMe };