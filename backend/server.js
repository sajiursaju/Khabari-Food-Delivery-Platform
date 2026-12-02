const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const mealRoutes = require('./routes/mealRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const orderRoutes = require('./routes/orderRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const offerRoutes = require('./routes/offerRoutes');
const deliveryRoutes = require('./routes/deliveryRoutes');
const carouselRoutes = require('./routes/carouselRoutes');
const app = express();
const path = require('path');
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/carousel', carouselRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/meals', mealRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/offers', offerRoutes);
app.use('/api/delivery', deliveryRoutes);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
// Health check
app.get('/', (req, res) => {
    res.json({ message: 'খাবারী Khabari API is running' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`খাবারী Khabari server running on port ${PORT}`);
});