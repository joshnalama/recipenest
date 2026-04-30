import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import AdminSidebar from './AdminSidebar';
import './Admin.css';

export default function AdminReported() {
  const [reported, setReported] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [msg,      setMsg]      = useState('');

  const fetchReported = () => {
    setLoading(true);
    api.get('/admin/reported').then(res => setReported(res.data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchReported(); }, []);

  const clearReport = async (id) => {
    await api.put(`/admin/reported/${id}/clear`);
    setMsg('Report cleared.');
    fetchReported();
  };

  const deleteRecipe = async (id) => {
    if (!window.confirm('Delete this reported recipe permanently?')) return;
    await api.delete(`/admin/recipes/${id}`);
    setMsg('Recipe deleted.');
    fetchReported();
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div className="container">
          <h1>Reported Content</h1>
          <p>Review and manage reported recipes</p>
        </div>
      </div>

      <div className="container admin-body">
        <AdminSidebar />

        <main>
          <div className="admin-section">
            <div className="admin-section-header">
              <h2>Reported Recipes ({reported.length})</h2>
            </div>
            {msg && <div className="alert alert-info">{msg}</div>}

            {loading ? (
              <div className="spinner-wrap"><div className="spinner" /></div>
            ) : reported.length === 0 ? (
              <div className="empty-state">
                <div className="icon">✅</div>
                <h3>No reported content</h3>
                <p>All recipes are clean!</p>
              </div>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Recipe</th><th>Chef</th><th>Category</th>
                      <th>Report Reason</th><th>Date</th><th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reported.map(r => (
                      <tr key={r.id}>
                        <td><strong>{r.title}</strong></td>
                        <td>{r.chef_name}</td>
                        <td><span className="badge badge-primary">{r.category}</span></td>
                        <td>
                          <span style={{ color: 'var(--danger)', fontSize: 13 }}>
                            {r.report_reason || 'No reason given'}
                          </span>
                        </td>
                        <td>{new Date(r.created_at).toLocaleDateString()}</td>
                        <td>
                          <div className="table-actions">
                            <button className="btn btn-secondary btn-sm" onClick={() => clearReport(r.id)}>
                              ✅ Clear Report
                            </button>
                            <button className="btn btn-danger btn-sm" onClick={() => deleteRecipe(r.id)}>
                              🗑️ Delete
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
