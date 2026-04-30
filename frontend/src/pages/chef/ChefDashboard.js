import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import './ChefDashboard.css';

export default function ChefDashboard() {
  const { chef } = useAuth();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/recipes', { params: { chef_id: chef.id } })
      .then(res => {
        // Filter to only this chef's recipes
        const mine = res.data.filter(r => r.chef_id === chef.id);
        setRecipes(mine);
      })
      .finally(() => setLoading(false));
  }, [chef.id]);

  const avatar = chef.profile_image ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(chef.name)}&background=e85d04&color=fff&size=200`;

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div className="container">
          <h1>Chef Dashboard</h1>
          <p>Welcome back, {chef.name}!</p>
        </div>
      </div>

      <div className="container dashboard-body">
        {/* Sidebar */}
        <aside className="dashboard-sidebar">
          <div className="sidebar-profile">
            <img src={avatar} alt={chef.name} className="sidebar-avatar" />
            <h3>{chef.name}</h3>
            {chef.specialty && <span className="badge badge-primary">{chef.specialty}</span>}
            {chef.location  && <p className="sidebar-location">📍 {chef.location}</p>}
          </div>
          <nav className="sidebar-nav">
            <Link to="/dashboard"          className="sidebar-link active">📊 Overview</Link>
            <Link to="/dashboard/recipes"  className="sidebar-link">🍽️ My Recipes</Link>
            <Link to="/dashboard/recipes/add" className="sidebar-link">➕ Add Recipe</Link>
            <Link to="/dashboard/profile"  className="sidebar-link">👤 Edit Profile</Link>
          </nav>
        </aside>

        {/* Main */}
        <main className="dashboard-main">
          {/* Stats */}
          <div className="dash-stats">
            <div className="dash-stat-card">
              <span className="dash-stat-icon">🍽️</span>
              <div>
                <span className="dash-stat-num">{loading ? '…' : recipes.length}</span>
                <span className="dash-stat-label">Total Recipes</span>
              </div>
            </div>
            <div className="dash-stat-card">
              <span className="dash-stat-icon">📍</span>
              <div>
                <span className="dash-stat-num">{chef.location || '—'}</span>
                <span className="dash-stat-label">Location</span>
              </div>
            </div>
            <div className="dash-stat-card">
              <span className="dash-stat-icon">🏷️</span>
              <div>
                <span className="dash-stat-num">{chef.specialty || '—'}</span>
                <span className="dash-stat-label">Specialty</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="dash-section">
            <h2>Quick Actions</h2>
            <div className="quick-actions">
              <Link to="/dashboard/recipes/add" className="quick-action-card">
                <span>➕</span><strong>Add New Recipe</strong>
                <p>Share a new Nepali dish</p>
              </Link>
              <Link to="/dashboard/recipes" className="quick-action-card">
                <span>📋</span><strong>Manage Recipes</strong>
                <p>Edit or delete your recipes</p>
              </Link>
              <Link to="/dashboard/profile" className="quick-action-card">
                <span>👤</span><strong>Update Profile</strong>
                <p>Edit your chef information</p>
              </Link>
            </div>
          </div>

          {/* Recent Recipes */}
          <div className="dash-section">
            <div className="dash-section-header">
              <h2>Recent Recipes</h2>
              <Link to="/dashboard/recipes" className="btn btn-outline btn-sm">View All</Link>
            </div>
            {loading ? (
              <div className="spinner-wrap"><div className="spinner" /></div>
            ) : recipes.length === 0 ? (
              <div className="empty-state">
                <div className="icon">🍽️</div>
                <h3>No recipes yet</h3>
                <p>Start by adding your first recipe!</p>
                <Link to="/dashboard/recipes/add" className="btn btn-primary mt-2">Add Recipe</Link>
              </div>
            ) : (
              <div className="recent-recipes-list">
                {recipes.slice(0, 5).map(r => (
                  <div key={r.id} className="recent-recipe-item">
                    <div className="recent-recipe-info">
                      <strong>{r.title}</strong>
                      <span className="badge badge-primary">{r.category}</span>
                    </div>
                    <div className="recent-recipe-actions">
                      <Link to={`/dashboard/recipes/edit/${r.id}`} className="btn btn-outline btn-sm">Edit</Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
