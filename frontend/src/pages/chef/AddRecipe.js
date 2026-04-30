import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import './ChefDashboard.css';
import './RecipeForm.css';

const CATEGORIES  = ['Main Course', 'Snack', 'Dessert', 'Side Dish', 'Soup', 'Breakfast', 'Other'];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

export default function AddRecipe() {
  const { chef } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', description: '', ingredients: '', instructions: '',
    category: 'Main Course', cooking_time: '', difficulty: 'Medium', image_url: ''
  });
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.title || !form.ingredients || !form.instructions) {
      return setError('Title, ingredients, and instructions are required.');
    }
    setLoading(true);
    try {
      // Convert ingredients textarea to JSON array
      const ingredientsArr = form.ingredients
        .split('\n')
        .map(s => s.trim())
        .filter(Boolean);

      await api.post('/recipes', {
        ...form,
        ingredients: JSON.stringify(ingredientsArr)
      });
      navigate('/dashboard/recipes');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create recipe.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div className="container">
          <h1>Add New Recipe</h1>
          <p>Share your authentic Nepali dish</p>
        </div>
      </div>

      <div className="container dashboard-body">
        <aside className="dashboard-sidebar">
          <div className="sidebar-profile">
            <img
              src={chef.profile_image || `https://ui-avatars.com/api/?name=${encodeURIComponent(chef.name)}&background=e85d04&color=fff`}
              alt={chef.name} className="sidebar-avatar"
            />
            <h3>{chef.name}</h3>
          </div>
          <nav className="sidebar-nav">
            <Link to="/dashboard"             className="sidebar-link">📊 Overview</Link>
            <Link to="/dashboard/recipes"     className="sidebar-link">🍽️ My Recipes</Link>
            <Link to="/dashboard/recipes/add" className="sidebar-link active">➕ Add Recipe</Link>
            <Link to="/dashboard/profile"     className="sidebar-link">👤 Edit Profile</Link>
          </nav>
        </aside>

        <main className="dashboard-main">
          <div className="dash-section">
            <h2>Recipe Details</h2>
            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit} className="recipe-form">
              <div className="recipe-form-grid">
                <div className="form-group span-2">
                  <label>Recipe Title *</label>
                  <input type="text" name="title" className="form-control"
                    placeholder="e.g. Chicken Momo" value={form.title} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select name="category" className="form-control" value={form.category} onChange={handleChange}>
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Difficulty</label>
                  <select name="difficulty" className="form-control" value={form.difficulty} onChange={handleChange}>
                    {DIFFICULTIES.map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Cooking Time</label>
                  <input type="text" name="cooking_time" className="form-control"
                    placeholder="e.g. 45 minutes" value={form.cooking_time} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Image URL</label>
                  <input type="url" name="image_url" className="form-control"
                    placeholder="https://…" value={form.image_url} onChange={handleChange} />
                </div>
                <div className="form-group span-2">
                  <label>Description</label>
                  <textarea name="description" className="form-control" rows={3}
                    placeholder="Brief description of the dish…"
                    value={form.description} onChange={handleChange} />
                </div>
                <div className="form-group span-2">
                  <label>Ingredients * <small>(one per line)</small></label>
                  <textarea name="ingredients" className="form-control" rows={8}
                    placeholder={"2 cups rice flour\n1 cup warm water\n1 tsp salt\n…"}
                    value={form.ingredients} onChange={handleChange} required />
                </div>
                <div className="form-group span-2">
                  <label>Instructions *</label>
                  <textarea name="instructions" className="form-control" rows={10}
                    placeholder={"1. Mix flour and water…\n2. Knead the dough…\n3. …"}
                    value={form.instructions} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? 'Saving…' : '✅ Save Recipe'}
                </button>
                <Link to="/dashboard/recipes" className="btn btn-outline">Cancel</Link>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
