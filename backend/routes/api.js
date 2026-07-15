const express = require('express');
const jwt = require('jsonwebtoken');
const FormSubmission = require('../models/FormSubmission');
const Fixer = require('../models/Fixer');
const bcrypt = require('bcryptjs');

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
    const secret = process.env.JWT_SECRET || 'fallback_secret_for_development';
    const decoded = jwt.verify(token, secret);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(403).json({ error: 'Invalid token' });
  }
};

// --- FIXER ROUTES ---

// Fixer Registration
router.post('/fixer/register', async (req, res) => {
  try {
    const { name, email, phone, password, city } = req.body;
    const existing = await Fixer.findOne({ email });
    if (existing) return res.status(400).json({ error: 'Email already registered' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const fixer = new Fixer({ name, email, phone, password: hashedPassword, city });
    await fixer.save();
    res.status(201).json({ message: 'Registration successful. Pending admin approval.' });
  } catch (error) {
    console.error('Fixer register error:', error);
    res.status(500).json({ error: 'Failed to register' });
  }
});

// Fixer Login
router.post('/fixer/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const fixer = await Fixer.findOne({ email });
    if (!fixer) return res.status(401).json({ error: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, fixer.password);
    if (!isMatch) return res.status(401).json({ error: 'Invalid credentials' });

    if (fixer.status === 'pending') return res.status(403).json({ error: 'Account pending admin approval' });
    if (fixer.status === 'rejected') return res.status(403).json({ error: 'Account rejected' });

    const secret = process.env.JWT_SECRET || 'fallback_secret_for_development';
    const token = jwt.sign({ id: fixer._id, email: fixer.email, city: fixer.city }, secret, { expiresIn: '7d' });
    res.json({ token, fixer });
  } catch (error) {
    console.error('Fixer login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Get available jobs in fixer's city
router.get('/fixer/jobs', verifyToken, async (req, res) => {
  try {
    const fixer = await Fixer.findById(req.user.id);
    if (!fixer) return res.status(404).json({ error: 'Fixer not found' });

    // Find jobs in the fixer's city that are 'new' OR assigned to this fixer
    const jobs = await FormSubmission.find({
      city: new RegExp(`^${fixer.city}$`, 'i'),
      $or: [
        { status: 'new', assignedTo: null },
        { assignedTo: fixer._id }
      ]
    }).sort({ created_at: -1 });
    
    res.json(jobs);
  } catch (error) {
    console.error('Fetch fixer jobs error:', error);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
});

// Accept a job
router.post('/fixer/jobs/:id/accept', verifyToken, async (req, res) => {
  try {
    const fixer = await Fixer.findById(req.user.id);
    if (!fixer || fixer.status !== 'approved') return res.status(403).json({ error: 'Unauthorized' });

    const job = await FormSubmission.findById(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    if (job.status !== 'new' || job.assignedTo) return res.status(400).json({ error: 'Job already taken' });

    job.status = 'scheduled';
    job.assignedTo = fixer._id;
    job.fixerName = fixer.name;
    await job.save();

    res.json({ message: 'Job accepted', job });
  } catch (error) {
    console.error('Accept job error:', error);
    res.status(500).json({ error: 'Failed to accept job' });
  }
});

// Complete a job
router.post('/fixer/jobs/:id/complete', verifyToken, async (req, res) => {
  try {
    const job = await FormSubmission.findOne({ _id: req.params.id, assignedTo: req.user.id });
    if (!job) return res.status(404).json({ error: 'Job not found or not assigned to you' });

    job.status = 'completed';
    await job.save();
    res.json({ message: 'Job completed', job });
  } catch (error) {
    console.error('Complete job error:', error);
    res.status(500).json({ error: 'Failed to complete job' });
  }
});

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
    const scheduled = await FormSubmission.countDocuments({ status: 'scheduled' });
    const completed = await FormSubmission.countDocuments({ status: 'completed' });
    res.json({ total, new: newCount, scheduled, completed });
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

// 8. Fetch fixers (Admin only)
router.get('/admin/fixers', verifyToken, async (req, res) => {
  try {
    const fixers = await Fixer.find().sort({ created_at: -1 });
    const fixersWithCount = await Promise.all(fixers.map(async (f) => {
      const completedCount = await FormSubmission.countDocuments({ assignedTo: f._id, status: 'completed' });
      const obj = f.toJSON();
      obj.completedCount = completedCount;
      return obj;
    }));
    res.json(fixersWithCount);
  } catch (error) {
    console.error('Fetch fixers error:', error);
    res.status(500).json({ error: 'Failed to fetch fixers' });
  }
});

// 9. Update fixer status (Admin only)
router.patch('/admin/fixers/:id/status', verifyToken, async (req, res) => {
  try {
    const { status } = req.body;
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const updated = await Fixer.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!updated) return res.status(404).json({ error: 'Fixer not found' });
    res.json(updated);
  } catch (error) {
    console.error('Update fixer error:', error);
    res.status(500).json({ error: 'Failed to update fixer' });
  }
});

module.exports = router;
