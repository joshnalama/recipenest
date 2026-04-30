const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getDb } = require('../database');
const { authenticateAdmin } = require('../middleware/auth');

const router = express.Router();
const ADMIN_JWT_SECRET = 'recipenest_admin_secret_2024';

// POST /api/admin/login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    const db = getDb();
    const admin = db.prepare('SELECT * FROM admin WHERE username = ?').get(username);

    if (!admin) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValidPassword = await bcrypt.compare(password, admin.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: admin.id, username: admin.username, email: admin.email },
      ADMIN_JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      token,
      admin: {
        id: admin.id,
        username: admin.username,
        email: admin.email
      }
    });
  } catch (err) {
    console.error('Admin login error:', err);
    res.status(500).json({ error: 'Login failed' });
  }
});

// GET /api/admin/dashboard - dashboard stats
router.get('/dashboard', authenticateAdmin, (req, res) => {
  try {
    const db = getDb();

    const totalChefs = db.prepare('SELECT COUNT(*) as count FROM chefs').get().count;
    const approvedChefs = db.prepare('SELECT COUNT(*) as count FROM chefs WHERE is_approved = 1').get().count;
    const pendingChefs = db.prepare('SELECT COUNT(*) as count FROM chefs WHERE is_approved = 0').get().count;
    const suspendedChefs = db.prepare('SELECT COUNT(*) as count FROM chefs WHERE is_active = 0').get().count;
    const totalRecipes = db.prepare('SELECT COUNT(*) as count FROM recipes').get().count;
    const reportedRecipes = db.prepare('SELECT COUNT(*) as count FROM recipes WHERE is_reported = 1').get().count;

    const recentChefs = db.prepare(`
      SELECT id, name, email, specialty, location, is_approved, is_active, created_at
      FROM chefs ORDER BY created_at DESC LIMIT 5
    `).all();

    const recentRecipes = db.prepare(`
      SELECT r.id, r.title, r.category, r.created_at, c.name as chef_name
      FROM recipes r JOIN chefs c ON r.chef_id = c.id
      ORDER BY r.created_at DESC LIMIT 5
    `).all();

    res.json({
      stats: {
        totalChefs,
        approvedChefs,
        pendingChefs,
        suspendedChefs,
        totalRecipes,
        reportedRecipes
      },
      recentChefs,
      recentRecipes
    });
  } catch (err) {
    console.error('Dashboard error:', err);
    res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
});

// GET /api/admin/chefs - all chefs
router.get('/chefs', authenticateAdmin, (req, res) => {
  try {
    const db = getDb();
    const chefs = db.prepare(`
      SELECT c.id, c.name, c.email, c.bio, c.specialty, c.location, c.phone,
             c.is_approved, c.is_active, c.created_at,
             COUNT(r.id) as recipe_count
      FROM chefs c
      LEFT JOIN recipes r ON r.chef_id = c.id
      GROUP BY c.id
      ORDER BY c.created_at DESC
    `).all();

    res.json(chefs);
  } catch (err) {
    console.error('Admin get chefs error:', err);
    res.status(500).json({ error: 'Failed to fetch chefs' });
  }
});

// PUT /api/admin/chefs/:id/approve - approve chef
router.put('/chefs/:id/approve', authenticateAdmin, (req, res) => {
  try {
    const db = getDb();
    const chef = db.prepare('SELECT id, is_approved FROM chefs WHERE id = ?').get(req.params.id);

    if (!chef) {
      return res.status(404).json({ error: 'Chef not found' });
    }

    db.prepare('UPDATE chefs SET is_approved = 1 WHERE id = ?').run(req.params.id);
    res.json({ message: 'Chef approved successfully' });
  } catch (err) {
    console.error('Approve chef error:', err);
    res.status(500).json({ error: 'Failed to approve chef' });
  }
});

// PUT /api/admin/chefs/:id/toggle - toggle chef active status
router.put('/chefs/:id/toggle', authenticateAdmin, (req, res) => {
  try {
    const db = getDb();
    const chef = db.prepare('SELECT id, is_active FROM chefs WHERE id = ?').get(req.params.id);

    if (!chef) {
      return res.status(404).json({ error: 'Chef not found' });
    }

    const newStatus = chef.is_active ? 0 : 1;
    db.prepare('UPDATE chefs SET is_active = ? WHERE id = ?').run(newStatus, req.params.id);

    res.json({
      message: newStatus ? 'Chef activated successfully' : 'Chef suspended successfully',
      is_active: newStatus
    });
  } catch (err) {
    console.error('Toggle chef error:', err);
    res.status(500).json({ error: 'Failed to toggle chef status' });
  }
});

// DELETE /api/admin/chefs/:id - delete chef
router.delete('/chefs/:id', authenticateAdmin, (req, res) => {
  try {
    const db = getDb();
    const chef = db.prepare('SELECT id FROM chefs WHERE id = ?').get(req.params.id);

    if (!chef) {
      return res.status(404).json({ error: 'Chef not found' });
    }

    db.prepare('DELETE FROM chefs WHERE id = ?').run(req.params.id);
    res.json({ message: 'Chef deleted successfully' });
  } catch (err) {
    console.error('Delete chef error:', err);
    res.status(500).json({ error: 'Failed to delete chef' });
  }
});

// GET /api/admin/recipes - all recipes
router.get('/recipes', authenticateAdmin, (req, res) => {
  try {
    const db = getDb();
    const recipes = db.prepare(`
      SELECT r.id, r.title, r.description, r.ingredients, r.instructions,
             r.category, r.cooking_time, r.difficulty, r.image_url,
             r.is_reported, r.report_reason, r.created_at, r.updated_at,
             c.id as chef_id, c.name as chef_name
      FROM recipes r
      JOIN chefs c ON r.chef_id = c.id
      ORDER BY r.created_at DESC
    `).all();

    res.json(recipes);
  } catch (err) {
    console.error('Admin get recipes error:', err);
    res.status(500).json({ error: 'Failed to fetch recipes' });
  }
});

// PUT /api/admin/recipes/:id - edit any recipe
router.put('/recipes/:id', authenticateAdmin, (req, res) => {
  try {
    const db = getDb();
    const recipe = db.prepare('SELECT * FROM recipes WHERE id = ?').get(req.params.id);

    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }

    const { title, description, ingredients, instructions, category, cooking_time, difficulty } = req.body;

    db.prepare(`
      UPDATE recipes
      SET title = ?, description = ?, ingredients = ?, instructions = ?,
          category = ?, cooking_time = ?, difficulty = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(
      title || recipe.title,
      description !== undefined ? description : recipe.description,
      ingredients || recipe.ingredients,
      instructions || recipe.instructions,
      category || recipe.category,
      cooking_time !== undefined ? cooking_time : recipe.cooking_time,
      difficulty || recipe.difficulty,
      req.params.id
    );

    const updatedRecipe = db.prepare('SELECT * FROM recipes WHERE id = ?').get(req.params.id);
    res.json({ message: 'Recipe updated successfully', recipe: updatedRecipe });
  } catch (err) {
    console.error('Admin update recipe error:', err);
    res.status(500).json({ error: 'Failed to update recipe' });
  }
});

// DELETE /api/admin/recipes/:id - delete any recipe
router.delete('/recipes/:id', authenticateAdmin, (req, res) => {
  try {
    const db = getDb();
    const recipe = db.prepare('SELECT id FROM recipes WHERE id = ?').get(req.params.id);

    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }

    db.prepare('DELETE FROM recipes WHERE id = ?').run(req.params.id);
    res.json({ message: 'Recipe deleted successfully' });
  } catch (err) {
    console.error('Admin delete recipe error:', err);
    res.status(500).json({ error: 'Failed to delete recipe' });
  }
});

// GET /api/admin/reported - get reported recipes
router.get('/reported', authenticateAdmin, (req, res) => {
  try {
    const db = getDb();
    const reported = db.prepare(`
      SELECT r.id, r.title, r.category, r.report_reason, r.created_at,
             c.id as chef_id, c.name as chef_name
      FROM recipes r
      JOIN chefs c ON r.chef_id = c.id
      WHERE r.is_reported = 1
      ORDER BY r.created_at DESC
    `).all();

    res.json(reported);
  } catch (err) {
    console.error('Get reported error:', err);
    res.status(500).json({ error: 'Failed to fetch reported recipes' });
  }
});

// PUT /api/admin/reported/:id/clear - clear report on recipe
router.put('/reported/:id/clear', authenticateAdmin, (req, res) => {
  try {
    const db = getDb();
    const recipe = db.prepare('SELECT id FROM recipes WHERE id = ?').get(req.params.id);

    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }

    db.prepare('UPDATE recipes SET is_reported = 0, report_reason = NULL WHERE id = ?').run(req.params.id);
    res.json({ message: 'Report cleared successfully' });
  } catch (err) {
    console.error('Clear report error:', err);
    res.status(500).json({ error: 'Failed to clear report' });
  }
});

module.exports = router;
