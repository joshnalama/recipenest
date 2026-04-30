const express = require('express');
const { getDb } = require('../database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// GET /api/recipes - get all recipes with optional sorting
router.get('/', (req, res) => {
  try {
    const { sort, category, search } = req.query;
    const db = getDb();

    let orderBy = 'r.created_at DESC';
    if (sort === 'oldest') orderBy = 'r.created_at ASC';
    else if (sort === 'az') orderBy = 'r.title ASC';
    else if (sort === 'za') orderBy = 'r.title DESC';
    else if (sort === 'difficulty') orderBy = "CASE r.difficulty WHEN 'Easy' THEN 1 WHEN 'Medium' THEN 2 WHEN 'Hard' THEN 3 ELSE 4 END ASC";

    let whereClause = 'WHERE c.is_approved = 1 AND c.is_active = 1';
    const params = [];

    if (category && category !== 'All') {
      whereClause += ' AND r.category = ?';
      params.push(category);
    }

    if (search) {
      whereClause += ' AND r.title LIKE ?';
      params.push(`%${search}%`);
    }

    const recipes = db.prepare(`
      SELECT r.id, r.title, r.description, r.ingredients, r.instructions,
             r.category, r.cooking_time, r.difficulty, r.image_url,
             r.created_at, r.updated_at,
             c.id as chef_id, c.name as chef_name, c.specialty as chef_specialty
      FROM recipes r
      JOIN chefs c ON r.chef_id = c.id
      ${whereClause}
      ORDER BY ${orderBy}
    `).all(...params);

    res.json(recipes);
  } catch (err) {
    console.error('Get recipes error:', err);
    res.status(500).json({ error: 'Failed to fetch recipes' });
  }
});

// GET /api/recipes/:id - get single recipe
router.get('/:id', (req, res) => {
  try {
    const db = getDb();
    const recipe = db.prepare(`
      SELECT r.id, r.title, r.description, r.ingredients, r.instructions,
             r.category, r.cooking_time, r.difficulty, r.image_url,
             r.created_at, r.updated_at,
             c.id as chef_id, c.name as chef_name, c.specialty as chef_specialty,
             c.location as chef_location
      FROM recipes r
      JOIN chefs c ON r.chef_id = c.id
      WHERE r.id = ?
    `).get(req.params.id);

    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }

    res.json(recipe);
  } catch (err) {
    console.error('Get recipe error:', err);
    res.status(500).json({ error: 'Failed to fetch recipe' });
  }
});

// POST /api/recipes - create recipe (protected)
router.post('/', authenticateToken, (req, res) => {
  try {
    const { title, description, ingredients, instructions, category, cooking_time, difficulty, image_url } = req.body;

    if (!title || !ingredients || !instructions) {
      return res.status(400).json({ error: 'Title, ingredients, and instructions are required' });
    }

    const db = getDb();

    const result = db.prepare(`
      INSERT INTO recipes (chef_id, title, description, ingredients, instructions, category, cooking_time, difficulty, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      req.chef.id, title, description || null, ingredients, instructions,
      category || 'Other', cooking_time || null, difficulty || 'Medium', image_url || null
    );

    const newRecipe = db.prepare('SELECT * FROM recipes WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json({ message: 'Recipe created successfully', recipe: newRecipe });
  } catch (err) {
    console.error('Create recipe error:', err);
    res.status(500).json({ error: 'Failed to create recipe' });
  }
});

// PUT /api/recipes/:id - update recipe (protected, own recipes only)
router.put('/:id', authenticateToken, (req, res) => {
  try {
    const db = getDb();
    const recipe = db.prepare('SELECT * FROM recipes WHERE id = ?').get(req.params.id);

    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }

    if (recipe.chef_id !== req.chef.id) {
      return res.status(403).json({ error: 'You can only edit your own recipes' });
    }

    const { title, description, ingredients, instructions, category, cooking_time, difficulty, image_url } = req.body;

    db.prepare(`
      UPDATE recipes
      SET title = ?, description = ?, ingredients = ?, instructions = ?,
          category = ?, cooking_time = ?, difficulty = ?, image_url = ?,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(
      title || recipe.title,
      description !== undefined ? description : recipe.description,
      ingredients || recipe.ingredients,
      instructions || recipe.instructions,
      category || recipe.category,
      cooking_time !== undefined ? cooking_time : recipe.cooking_time,
      difficulty || recipe.difficulty,
      image_url !== undefined ? image_url : recipe.image_url,
      req.params.id
    );

    const updatedRecipe = db.prepare('SELECT * FROM recipes WHERE id = ?').get(req.params.id);
    res.json({ message: 'Recipe updated successfully', recipe: updatedRecipe });
  } catch (err) {
    console.error('Update recipe error:', err);
    res.status(500).json({ error: 'Failed to update recipe' });
  }
});

// DELETE /api/recipes/:id - delete recipe (protected, own recipes only)
router.delete('/:id', authenticateToken, (req, res) => {
  try {
    const db = getDb();
    const recipe = db.prepare('SELECT * FROM recipes WHERE id = ?').get(req.params.id);

    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }

    if (recipe.chef_id !== req.chef.id) {
      return res.status(403).json({ error: 'You can only delete your own recipes' });
    }

    db.prepare('DELETE FROM recipes WHERE id = ?').run(req.params.id);
    res.json({ message: 'Recipe deleted successfully' });
  } catch (err) {
    console.error('Delete recipe error:', err);
    res.status(500).json({ error: 'Failed to delete recipe' });
  }
});

// POST /api/recipes/:id/report - report a recipe
router.post('/:id/report', (req, res) => {
  try {
    const { reason } = req.body;
    const db = getDb();

    const recipe = db.prepare('SELECT id FROM recipes WHERE id = ?').get(req.params.id);
    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }

    db.prepare(`
      UPDATE recipes SET is_reported = 1, report_reason = ? WHERE id = ?
    `).run(reason || 'No reason provided', req.params.id);

    res.json({ message: 'Recipe reported successfully' });
  } catch (err) {
    console.error('Report recipe error:', err);
    res.status(500).json({ error: 'Failed to report recipe' });
  }
});

module.exports = router;
