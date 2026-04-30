import React, { useEffect, useState } from 'react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import api from '../../utils/api';
import AdminSidebar from './AdminSidebar';
import './Admin.css';

export default function AdminDashboard() {
  const { admin } = useAdminAuth();
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard')
      .then(res => setData(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div className="container">
          <h1>Admin Dashboard</h1>
          <p>Welcome, {admin?.username}! Here's your overview.</p>
        </div>
      </div>

      <div className="container admin-body">
        <AdminSidebar />

        <main>
          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /></div>
          ) : data ? (
            <>
              {/* Stats */}
              <div className="admin-stats">
                <div className="admin-stat-card">
                  <span className="admin-stat-icon">👨‍🍳</span>
                  <div>
                    <span className="admin-stat-num">{data.stats.totalChefs}</span>
                    <span className="admin-stat-label">Total Chefs</span>
                  </div>
                </div>
                <div className="admin-stat-card">
                  <span className="admin-stat-icon">✅</span>
                  <div>
                    <span className="admin-stat-num">{data.stats.approvedChefs}</span>
                    <span className="admin-stat-label">Approved Chefs</span>
                  </div>
                </div>
                <div className="admin-stat-card">
                  <span className="admin-stat-icon">⏳</span>
                  <div>
                    <span className="admin-stat-num">{data.stats.pendingChefs}</span>
                    <span className="admin-stat-label">Pending Approval</span>
                  </div>
                </div>
                <div className="admin-stat-card">
                  <span className="admin-stat-icon">🍽️</span>
                  <div>
                    <span className="admin-stat-num">{data.stats.totalRecipes}</span>
                    <span className="admin-stat-label">Total Recipes</span>
                  </div>
                </div>
                <div className="admin-stat-card">
                  <span className="admin-stat-icon">⚠️</span>
                  <div>
                    <span className="admin-stat-num">{data.stats.reportedRecipes}</span>
                    <span className="admin-stat-label">Reported Recipes</span>
                  </div>
                </div>
                <div className="admin-stat-card">
                  <span className="admin-stat-icon">🚫</span>
                  <div>
                    <span className="admin-stat-num">{data.stats.suspendedChefs}</span>
                    <span className="admin-stat-label">Suspended Chefs</span>
                  </div>
                </div>
              </div>

              {/* Recent Chefs */}
              <div className="admin-section">
                <h2>Recent Chefs</h2>
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr><th>Name</th><th>Email</th><th>Specialty</th><th>Status</th><th>Joined</th></tr>
                    </thead>
                    <tbody>
                      {data.recentChefs.map(c => (
                        <tr key={c.id}>
                          <td><strong>{c.name}</strong></td>
                          <td>{c.email}</td>
                          <td>{c.specialty || '—'}</td>
                          <td>
                            {!c.is_active
                              ? <span className="badge badge-danger">Suspended</span>
                              : c.is_approved
                                ? <span className="badge badge-success">Approved</span>
                                : <span className="badge badge-warning">Pending</span>
                            }
                          </td>
                          <td>{new Date(c.created_at).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Recent Recipes */}
              <div className="admin-section">
                <h2>Recent Recipes</h2>
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr><th>Title</th><th>Chef</th><th>Category</th><th>Added</th></tr>
                    </thead>
                    <tbody>
                      {data.recentRecipes.map(r => (
                        <tr key={r.id}>
                          <td><strong>{r.title}</strong></td>
                          <td>{r.chef_name}</td>
                          <td><span className="badge badge-primary">{r.category}</span></td>
                          <td>{new Date(r.created_at).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : null}
        </main>
      </div>
    </div>
  );
}
