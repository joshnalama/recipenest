import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import AdminSidebar from './AdminSidebar';
import './Admin.css';

export default function AdminRecipes() {
  const [recipes,  setRecipes]  = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [msg,      setMsg]      = useState('');
  const [editing,  setEditing]  = useState(null); // recipe being edited
  const [editForm, setEditForm] = useState({});

  const fetchRecipes = () => {
    setLoading(true);
    api.get('/admin/recipes').then(res => setRecipes(res.data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchRecipes(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this recipe permanently?')) return;
    await api.delete(`/admin/recipes/${id}`);
    setMsg('Recipe deleted.');
    fetchRecipes();
  };

  const openEdit = (recipe) => {
    setEditing(recipe.id);
    setEditForm({
      title:        recipe.title,
      category:     recipe.category,
      difficulty:   recipe.difficulty,
      cooking_time: recipe.cooking_time || '',
      description:  recipe.description  || '',
    });
  };

  const handleEditSave = async () => {
    await api.put(`/admin/recipes/${editing}`, editForm);
    setMsg('Recipe updated.');
    setEditing(null);
    fetchRecipes();
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div className="container">
          <h1>Manage Recipes</h1>
          <p>Edit or delete any recipe on the platform</p>
        </div>
      </div>

      <div className="container admin-body">
        <AdminSidebar />

        <main>
          <div className="admin-section">
            <div className="admin-section-header">
              <h2>All Recipes ({recipes.length})</h2>
            </div>
            {msg && <div className="alert alert-info">{msg}</div>}

            {/* Inline Edit Modal */}
            {editing && (
              <div className="modal-overlay" onClick={() => setEditing(null)}>
                <div className="modal" onClick={e => e.stopPropagation()}>
                  <div className="modal-header">
                    <h3>Edit Recipe</h3>
                    <button className="modal-close" onClick={() => setEditing(null)}>×</button>
                  </div>
                  <div className="modal-body">
                    <div className="form-group">
                      <label>Title</label>
                      <input className="form-control" value={editForm.title}
                        onChange={e => setEditForm({ ...editForm, title: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label>Category</label>
                      <input className="form-control" value={editForm.category}
                        onChange={e => setEditForm({ ...editForm, category: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label>Difficulty</label>
                      <select className="form-control" value={editForm.difficulty}
                        onChange={e => setEditForm({ ...editForm, difficulty: e.target.value })}>
                        <option>Easy</option><option>Medium</option><option>Hard</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Cooking Time</label>
                      <input className="form-control" value={editForm.cooking_time}
                        onChange={e => setEditForm({ ...editForm, cooking_time: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label>Description</label>
                      <textarea className="form-control" rows={3} value={editForm.description}
                        onChange={e => setEditForm({ ...editForm, description: e.target.value })} />
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button className="btn btn-primary" onClick={handleEditSave}>Save Changes</button>
                    <button className="btn btn-outline" onClick={() => setEditing(null)}>Cancel</button>
                  </div>
                </div>
              </div>
            )}

            {loading ? (
              <div className="spinner-wrap"><div className="spinner" /></div>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Recipe</th><th>Chef</th><th>Category</th>
                      <th>Difficulty</th><th>Reported</th><th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recipes.map(r => (
                      <tr key={r.id}>
                        <td>
                          <strong>{r.title}</strong>
                          <div style={{ fontSize: 12, color: 'var(--text-light)' }}>
                            {new Date(r.created_at).toLocaleDateString()}
                          </div>
                        </td>
                        <td>{r.chef_name}</td>
                        <td><span className="badge badge-primary">{r.category}</span></td>
                        <td>
                          <span className={`badge ${r.difficulty === 'Easy' ? 'badge-success' : r.difficulty === 'Hard' ? 'badge-danger' : 'badge-warning'}`}>
                            {r.difficulty}
                          </span>
                        </td>
                        <td>
                          {r.is_reported
                            ? <span className="badge badge-danger">⚠️ Yes</span>
                            : <span className="badge badge-dark">No</span>
                          }
                        </td>
                        <td>
                          <div className="table-actions">
                            <button className="btn btn-secondary btn-sm" onClick={() => openEdit(r)}>✏️ Edit</button>
                            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(r.id)}>🗑️ Delete</button>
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
