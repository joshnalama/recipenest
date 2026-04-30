import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import './ChefDashboard.css';
import './MyRecipes.css';

export default function MyRecipes() {
  const { chef } = useAuth();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);
  const [msg, setMsg] = useState('');

  const fetchRecipes = () => {
    setLoading(true);
    api.get('/recipes')
      .then(res => setRecipes(res.data.filter(r => r.chef_id === chef.id)))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchRecipes(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this recipe? This cannot be undone.')) return;
    setDeleting(id);
    try {
      await api.delete(`/recipes/${id}`);
      setMsg('Recipe deleted successfully.');
      fetchRecipes();
    } catch {
      setMsg('Failed to delete recipe.');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div className="container">
          <h1>My Recipes</h1>
          <p>Manage your recipe portfolio</p>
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
            <div className="dash-section-header">
              <h2>All Recipes ({recipes.length})</h2>
              <Link to="/dashboard/recipes/add" className="btn btn-primary btn-sm">+ Add Recipe</Link>
            </div>

            {msg && <div className="alert alert-info">{msg}</div>}

            {loading ? (
              <div className="spinner-wrap"><div className="spinner" /></div>
            ) : recipes.length === 0 ? (
              <div className="empty-state">
                <div className="icon">🍽️</div>
                <h3>No recipes yet</h3>
                <Link to="/dashboard/recipes/add" className="btn btn-primary mt-2">Add Your First Recipe</Link>
              </div>
            ) : (
              <div className="my-recipes-table-wrap">
                <table className="my-recipes-table">
                  <thead>
                    <tr>
                      <th>Recipe</th>
                      <th>Category</th>
                      <th>Difficulty</th>
                      <th>Cook Time</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recipes.map(r => (
                      <tr key={r.id}>
                        <td>
                          <div className="recipe-table-title">
                            {r.image_url && (
                              <img src={r.image_url} alt={r.title} className="recipe-table-thumb"
                                onError={e => { e.target.style.display = 'none'; }} />
                            )}
                            <div>
                              <strong>{r.title}</strong>
                              {r.description && <p>{r.description.slice(0, 60)}…</p>}
                            </div>
                          </div>
                        </td>
                        <td><span className="badge badge-primary">{r.category}</span></td>
                        <td><span className={`badge ${r.difficulty === 'Easy' ? 'badge-success' : r.difficulty === 'Hard' ? 'badge-danger' : 'badge-warning'}`}>{r.difficulty}</span></td>
                        <td>{r.cooking_time || '—'}</td>
                        <td>
                          <div className="table-actions">
                            <Link to={`/recipes/${r.id}`} className="btn btn-outline btn-sm">View</Link>
                            <Link to={`/dashboard/recipes/edit/${r.id}`} className="btn btn-secondary btn-sm">Edit</Link>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDelete(r.id)}
                              disabled={deleting === r.id}
                            >
                              {deleting === r.id ? '…' : 'Delete'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
