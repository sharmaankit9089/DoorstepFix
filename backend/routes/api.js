const express = require('express');
const jwt = require('jsonwebtoken');
const FormSubmission = require('../models/FormSubmission');

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_development';
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'password123';

// 1. Submit form data
router.post('/submissions', async (req, res) => {
  try {
    const newSubmission = new FormSubmission(req.body);
    await newSubmission.save();
    res.status(201).json({ message: 'Form submitted successfully', id: newSubmission._id });
  } catch (error) {
    console.error('Submission error:', error);
    res.status(500).json({ error: 'Failed to submit form' });
  }
});

// 2. Admin login
router.post('/admin/login', (req, res) => {
  const { username, password } = req.body;
  const expectedUsername = (process.env.ADMIN_USERNAME || 'admin').trim();
  const expectedPassword = (process.env.ADMIN_PASSWORD || 'password123').trim();
  const secret = process.env.JWT_SECRET || 'fallback_secret_for_development';

  console.log(`Login attempt: user='${username}', pass='${password}'`);
  console.log(`Expected: user='${expectedUsername}', pass='${expectedPassword}'`);

  if (username === expectedUsername && password === expectedPassword) {
    const token = jwt.sign({ username }, secret, { expiresIn: '1d' });
    res.json({ token, username });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Middleware to verify JWT
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: 'No token provided' });

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(403).json({ error: 'Invalid token' });
  }
};

// 3. Fetch bookings (Admin only)
router.get('/admin/bookings', verifyToken, async (req, res) => {
  try {
    const bookings = await FormSubmission.find().sort({ created_at: -1 });
    res.json(bookings);
  } catch (error) {
    console.error('Fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

// 4. Fetch stats (Admin only)
router.get('/admin/stats', verifyToken, async (req, res) => {
  try {
    const total = await FormSubmission.countDocuments();
    const newCount = await FormSubmission.countDocuments({ status: 'new' });
    const contacted = await FormSubmission.countDocuments({ status: 'contacted' });
    const completed = await FormSubmission.countDocuments({ status: 'completed' });
    res.json({ total, new: newCount, contacted, completed });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// 5. Fetch AB stats (Admin only) - Stub for now
router.get('/admin/ab-stats', verifyToken, async (req, res) => {
  res.json({
    variant_A_bookings: 0,
    variant_B_bookings: 0,
    winner: 'tie',
    lift_pct: null
  });
});

// 6. Update booking status
router.patch('/admin/bookings/:id', verifyToken, async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await FormSubmission.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!updated) return res.status(404).json({ error: 'Not found' });
    res.json(updated);
  } catch (error) {
    console.error('Update error:', error);
    res.status(500).json({ error: 'Failed to update' });
  }
});

// 7. Delete booking
router.delete('/admin/bookings/:id', verifyToken, async (req, res) => {
  try {
    const deleted = await FormSubmission.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ error: 'Failed to delete' });
  }
});

module.exports = router;
