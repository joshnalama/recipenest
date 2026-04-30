const express = require('express');
const { getDb } = require('../database');

const router = express.Router();

// GET /api/chefs - get all approved chefs
router.get('/', (req, res) => {
  try {
    const db = getDb();
    const chefs = db.prepare(`
      SELECT id, name, email, bio, specialty, location, phone, profile_image, created_at,
             (SELECT COUNT(*) FROM recipes WHERE chef_id = chefs.id) as recipe_count
      FROM chefs
      WHERE is_approved = 1 AND is_active = 1
      ORDER BY created_at DESC
    `).all();

    res.json(chefs);
  } catch (err) {
    console.error('Get chefs error:', err);
    res.status(500).json({ error: 'Failed to fetch chefs' });
  }
});

// GET /api/chefs/all - get ALL chefs (for login page user listing)
router.get('/all', (req, res) => {
  try {
    const db = getDb();
    const chefs = db.prepare(`
      SELECT id, name, email, bio, specialty, location, phone, profile_image,
             is_approved, is_active, created_at,
             (SELECT COUNT(*) FROM recipes WHERE chef_id = chefs.id) as recipe_count
      FROM chefs
      ORDER BY created_at ASC
    `).all();
    res.json(chefs);
  } catch (err) {
    console.error('Get all chefs error:', err);
    res.status(500).json({ error: 'Failed to fetch chefs' });
  }
});

// GET /api/chefs/:id - get single chef with their recipes
router.get('/:id', (req, res) => {
  try {
    const db = getDb();
    const chef = db.prepare(`
      SELECT id, name, email, bio, specialty, location, phone, profile_image, created_at
      FROM chefs
      WHERE id = ? AND is_approved = 1 AND is_active = 1
    `).get(req.params.id);

    if (!chef) {
      return res.status(404).json({ error: 'Chef not found' });
    }

    const recipes = db.prepare(`
      SELECT id, title, description, category, cooking_time, difficulty, image_url, created_at
      FROM recipes
      WHERE chef_id = ?
      ORDER BY created_at DESC
    `).all(req.params.id);

    res.json({ ...chef, recipes });
  } catch (err) {
    console.error('Get chef error:', err);
    res.status(500).json({ error: 'Failed to fetch chef' });
  }
});

module.exports = router;
