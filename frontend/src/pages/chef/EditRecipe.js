import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import './ChefDashboard.css';
import './RecipeForm.css';

const CATEGORIES   = ['Main Course', 'Snack', 'Dessert', 'Side Dish', 'Soup', 'Breakfast', 'Other'];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

export default function EditRecipe() {
  const { id } = useParams();
  const { chef } = useAuth();
  const navigate  = useNavigate();
  const [form, setForm] = useState(null);
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(true);
  const [saving,  setSaving]  = useState(false);

  useEffect(() => {
    api.get(`/recipes/${id}`)
      .then(res => {
        const r = res.data;
        if (r.chef_id !== chef.id) {
          setError('You can only edit your own recipes.');
          return;
        }
        // Parse ingredients back to newline-separated string
        let ingText = '';
        try {
          const arr = JSON.parse(r.ingredients);
          ingText = Array.isArray(arr) ? arr.join('\n') : r.ingredients;
        } catch { ingText = r.ingredients; }

        setForm({
          title: r.title || '',
          description: r.description || '',
          ingredients: ingText,
          instructions: r.instructions || '',
          category: r.category || 'Main Course',
          cooking_time: r.cooking_time || '',
          difficulty: r.difficulty || 'Medium',
          image_url: r.image_url || '',
        });
      })
      .catch(() => setError('Recipe not found.'))
      .finally(() => setLoading(false));
  }, [id, chef.id]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const ingredientsArr = form.ingredients
        .split('\n').map(s => s.trim()).filter(Boolean);
      await api.put(`/recipes/${id}`, { ...form, ingredients: JSON.stringify(ingredientsArr) });
      navigate('/dashboard/recipes');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update recipe.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>;

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div className="container">
          <h1>Edit Recipe</h1>
          <p>Update your recipe details</p>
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
            <Link to="/dashboard/recipes"     className="sidebar-link active">🍽️ My Recipes</Link>
            <Link to="/dashboard/recipes/add" className="sidebar-link">➕ Add Recipe</Link>
            <Link to="/dashboard/profile"     className="sidebar-link">👤 Edit Profile</Link>
          </nav>
        </aside>

        <main className="dashboard-main">
          <div className="dash-section">
            <h2>Edit Recipe</h2>
            {error && <div className="alert alert-danger">{error}</div>}

            {form && (
              <form onSubmit={handleSubmit} className="recipe-form">
                <div className="recipe-form-grid">
                  <div className="form-group span-2">
                    <label>Recipe Title *</label>
                    <input type="text" name="title" className="form-control"
                      value={form.title} onChange={handleChange} required />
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
                      value={form.cooking_time} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label>Image URL</label>
                    <input type="url" name="image_url" className="form-control"
                      value={form.image_url} onChange={handleChange} />
                  </div>
                  <div className="form-group span-2">
                    <label>Description</label>
                    <textarea name="description" className="form-control" rows={3}
                      value={form.description} onChange={handleChange} />
                  </div>
                  <div className="form-group span-2">
                    <label>Ingredients * <small>(one per line)</small></label>
                    <textarea name="ingredients" className="form-control" rows={8}
                      value={form.ingredients} onChange={handleChange} required />
                  </div>
                  <div className="form-group span-2">
                    <label>Instructions *</label>
                    <textarea name="instructions" className="form-control" rows={10}
                      value={form.instructions} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? 'Saving…' : '✅ Update Recipe'}
                  </button>
                  <Link to="/dashboard/recipes" className="btn btn-outline">Cancel</Link>
                </div>
              </form>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
