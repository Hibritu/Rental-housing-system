const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { hashPassword, comparePassword } = require('../utils/hash');
const jwt = require('jsonwebtoken');
const authController = require('../controllers/authController');
router.post('/register', authController.register);
router.post('/login', authController.login);
// Register


// Login

module.exports = router;