require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const request = require('request');

const { hashPassword, comparePassword } = require('./utils/hash');
const { createUser, findUserByEmail } = require('./models/User');
const { authMiddleware } = require('./middlewares/authMiddleware');

// Route imports
const authRoutes = require('./routes/auth');
const houseRoutes = require('./routes/houses');
const applicationRoutes = require('./routes/applications');
const chapaRoutes = require('./routes/chapa');

const app = express();
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/auth', authRoutes);
app.use('/houses', houseRoutes);
app.use('/applications', applicationRoutes);
app.use('/api/chapa', chapaRoutes); // ✅ Chapa Payment

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB Atlas connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Default Route
app.get('/', (req, res) => {
  res.send('✅ API is running');
});


// Auth, Login, Signup, etc. [Keep your existing code here...]

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
