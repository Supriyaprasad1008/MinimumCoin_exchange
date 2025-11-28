const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');


// register
router.post('/register', async (req, res) => {
const { name, email, password } = req.body;
try {
const existing = await User.findOne({ email });
if (existing) return res.status(400).json({ message: 'Email exists' });
const salt = await bcrypt.genSalt(10);
const passwordHash = await bcrypt.hash(password, salt);
const user = new User({ name, email, passwordHash });
await user.save();
res.json({ message: 'ok' });
} catch (err) { res.status(500).json({ error: err.message }); }
});


// login
router.post('/login', async (req, res) => {
const { email, password } = req.body;
try {
const user = await User.findOne({ email });
if (!user) return res.status(400).json({ message: 'Invalid cred' });
const isMatch = await bcrypt.compare(password, user.passwordHash);
if (!isMatch) return res.status(400).json({ message: 'Invalid cred' });
const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });
res.json({ token, name: user.name });
} catch (err) { res.status(500).json({ error: err.message }); }
});


module.exports = router;