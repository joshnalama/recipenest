import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import AdminSidebar from './AdminSidebar';
import './Admin.css';

export default function AdminChefs() {
  const [chefs,   setChefs]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg,     setMsg]     = useState('');

  const fetchChefs = () => {
    setLoading(true);
    api.get('/admin/chefs').then(res => setChefs(res.data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchChefs(); }, []);

  const approve = async (id) => {
    await api.put(`/admin/chefs/${id}/approve`);
    setMsg('Chef approved!');
    fetchChefs();
  };

  const toggle = async (id, isActive) => {
    await api.put(`/admin/chefs/${id}/toggle`);
    setMsg(isActive ? 'Chef suspended.' : 'Chef activated.');
    fetchChefs();
  };

  const remove = async (id) => {
    if (!window.confirm('Permanently delete this chef and all their recipes?')) return;
    await api.delete(`/admin/chefs/${id}`);
    setMsg('Chef deleted.');
    fetchChefs();
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div className="container">
          <h1>Manage Chefs</h1>
          <p>Approve, suspend, or remove chef accounts</p>
        </div>
      </div>

      <div className="container admin-body">
        <AdminSidebar />

        <main>
          <div className="admin-section">
            <div className="admin-section-header">
              <h2>All Chefs ({chefs.length})</h2>
            </div>
            {msg && <div className="alert alert-info">{msg}</div>}

            {loading ? (
              <div className="spinner-wrap"><div className="spinner" /></div>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Chef</th><th>Email</th><th>Specialty</th>
                      <th>Recipes</th><th>Status</th><th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {chefs.map(c => (
                      <tr key={c.id}>
                        <td>
                          <strong>{c.name}</strong>
                          {c.location && <div style={{ fontSize: 12, color: 'var(--text-light)' }}>📍 {c.location}</div>}
                        </td>
                        <td>{c.email}</td>
                        <td>{c.specialty || '—'}</td>
                        <td>{c.recipe_count}</td>
                        <td>
                          {!c.is_active
                            ? <span className="badge badge-danger">Suspended</span>
                            : c.is_approved
                              ? <span className="badge badge-success">Approved</span>
                              : <span className="badge badge-warning">Pending</span>
                          }
                        </td>
                        <td>
                          <div className="table-actions">
                            {!c.is_approved && c.is_active && (
                              <button className="btn btn-secondary btn-sm" onClick={() => approve(c.id)}>
                                ✅ Approve
                              </button>
                            )}
                            <button
                              className={`btn btn-sm ${c.is_active ? 'btn-danger' : 'btn-secondary'}`}
                              onClick={() => toggle(c.id, c.is_active)}
                            >
                              {c.is_active ? '🚫 Suspend' : '✅ Activate'}
                            </button>
                            <button className="btn btn-danger btn-sm" onClick={() => remove(c.id)}>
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
