const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getDb } = require('../database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();
const JWT_SECRET = 'recipenest_secret_key_2024';

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, bio, specialty, location, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    const db = getDb();

    const existingChef = db.prepare('SELECT id FROM chefs WHERE email = ?').get(email);
    if (existingChef) {
      return res.status(409).json({ error: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = db.prepare(`
      INSERT INTO chefs (name, email, password, bio, specialty, location, phone, is_approved, is_active)
      VALUES (?, ?, ?, ?, ?, ?, ?, 0, 1)
    `).run(name, email, hashedPassword, bio || null, specialty || null, location || null, phone || null);

    res.status(201).json({
      message: 'Registration successful! Your account is pending admin approval.',
      chefId: result.lastInsertRowid
    });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const db = getDb();
    const chef = db.prepare('SELECT * FROM chefs WHERE email = ?').get(email);

    if (!chef) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isValidPassword = await bcrypt.compare(password, chef.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    if (!chef.is_active) {
      return res.status(403).json({ error: 'Your account has been suspended' });
    }

    if (!chef.is_approved) {
      return res.status(403).json({ error: 'Your account is pending admin approval' });
    }

    const token = jwt.sign(
      { id: chef.id, email: chef.email, name: chef.name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      chef: {
        id: chef.id,
        name: chef.name,
        email: chef.email,
        bio: chef.bio,
        specialty: chef.specialty,
        location: chef.location,
        phone: chef.phone,
        profile_image: chef.profile_image
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login failed' });
  }
});

// GET /api/auth/profile
router.get('/profile', authenticateToken, (req, res) => {
  try {
    const db = getDb();
    const chef = db.prepare(
      'SELECT id, name, email, bio, specialty, location, phone, profile_image, is_approved, is_active, created_at FROM chefs WHERE id = ?'
    ).get(req.chef.id);

    if (!chef) {
      return res.status(404).json({ error: 'Chef not found' });
    }

    res.json(chef);
  } catch (err) {
    console.error('Profile error:', err);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// PUT /api/auth/profile
router.put('/profile', authenticateToken, async (req, res) => {
  try {
    const { name, bio, specialty, location, phone } = req.body;
    const db = getDb();

    db.prepare(`
      UPDATE chefs SET name = ?, bio = ?, specialty = ?, location = ?, phone = ?
      WHERE id = ?
    `).run(name, bio, specialty, location, phone, req.chef.id);

    const updatedChef = db.prepare(
      'SELECT id, name, email, bio, specialty, location, phone, profile_image, is_approved, is_active, created_at FROM chefs WHERE id = ?'
    ).get(req.chef.id);

    res.json({ message: 'Profile updated successfully', chef: updatedChef });
  } catch (err) {
    console.error('Update profile error:', err);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

module.exports = router;
