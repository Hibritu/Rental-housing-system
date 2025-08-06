// controllers/authController.js
const bcrypt = require('bcrypt');
const User = require('../models/User'); // Adjust path if different
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      email,
      password: hashedPassword,
      role
    });

    await user.save();

    res.status(201).json({ message: "User registered successfully", user });
  } catch (err) {
    console.error("REGISTER ERROR:", err); // <-- check terminal for this
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
exports.login = async (req, res) => {

    try {
        const { email, password } = req.body;
    
        if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
        }
    
        const user = await User.findOne({ email });
        if (!user) {
        return res.status(404).json({ message: "User not found" });
        }
    
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
        }
    
        // Generate JWT token
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    
        res.cookie('token', token, { httpOnly: true });
        res.json({ message: "Login successful", token });
    } catch (err) {
        console.error("LOGIN ERROR:", err); // <-- check terminal for this
        res.status(500).json({ message: "Server error", error: err.message });
    }
}