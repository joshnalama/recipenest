import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import './Auth.css';
import './Login.css';

export default function Login() {
  const { login }  = useAuth();
  const navigate   = useNavigate();
  const [form,    setForm]    = useState({ email: '', password: '' });
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);
  const [users,   setUsers]   = useState([]);
  const [showPwd, setShowPwd] = useState(false);

  // Fetch all registered chefs to display on the login page
  useEffect(() => {
    api.get('/chefs/all')
      .then(res => setUsers(res.data))
      .catch(() => {
        // Fallback to approved chefs only
        api.get('/chefs').then(r => setUsers(r.data));
      });
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Click a user row to auto-fill email
  const fillEmail = (email) => {
    setForm(f => ({ ...f, email }));
  };

  const statusBadge = (u) => {
    if (!u.is_active)   return <span className="ul-badge ul-suspended">Suspended</span>;
    if (!u.is_approved) return <span className="ul-badge ul-pending">Pending</span>;
    return <span className="ul-badge ul-approved">Approved</span>;
  };

  return (
    <div className="login-page">
      {/* ── Left: Login Form ── */}
      <div className="login-form-side">
        <div className="auth-card" style={{ boxShadow: 'none', padding: '0' }}>
          <div className="auth-header">
            <span className="auth-icon">🍛</span>
            <h2>Chef Login</h2>
            <p>Sign in to your RecipeNest account</p>
          </div>

          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email" name="email" className="form-control"
                placeholder="your@email.com"
                value={form.email} onChange={handleChange} required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <div className="pwd-wrap">
                <input
                  type={showPwd ? 'text' : 'password'}
                  name="password" className="form-control"
                  placeholder="Enter your password"
                  value={form.password} onChange={handleChange} required
                />
                <button type="button" className="pwd-toggle" onClick={() => setShowPwd(!showPwd)}>
                  {showPwd ? '🙈' : '👁️'}
                </button>
              </div>
            </div>
            <button type="submit" className="btn btn-primary auth-submit" disabled={loading}>
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>

          <div className="auth-footer">
            <p>Don't have an account? <Link to="/register">Register here</Link></p>
            <p className="auth-admin-link">Admin? <Link to="/admin/login">Admin Login →</Link></p>
          </div>

          <div className="auth-demo">
            <strong>Default password for all demo chefs:</strong> <code>chef123</code>
          </div>
        </div>
      </div>

      {/* ── Right: All Users Table ── */}
      <div className="login-users-side">
        <div className="users-panel">
          <div className="users-panel-header">
            <h3>👥 Registered Chefs</h3>
            <span className="users-count">{users.length} users</span>
          </div>

          <div className="users-table-wrap">
            <table className="users-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Chef</th>
                  <th>Email</th>
                  <th>Specialty</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Login</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u, i) => {
                  const avatar = u.profile_image ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=e85d04&color=fff&size=60`;
                  return (
                    <tr key={u.id} className="users-table-row">
                      <td className="ul-num">{i + 1}</td>
                      <td>
                        <div className="ul-chef-cell">
                          <img src={avatar} alt={u.name} className="ul-avatar"
                            onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=e85d04&color=fff`; }}
                          />
                          <div>
                            <strong>{u.name}</strong>
                            {u.recipe_count !== undefined && (
                              <span className="ul-recipes">🍽️ {u.recipe_count} recipes</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="ul-email">{u.email}</td>
                      <td>{u.specialty || <span className="ul-empty">—</span>}</td>
                      <td>{u.location  || <span className="ul-empty">—</span>}</td>
                      <td>{statusBadge(u)}</td>
                      <td>
                        <button
                          className="btn btn-outline btn-sm ul-fill-btn"
                          onClick={() => fillEmail(u.email)}
                          title="Fill email into login form"
                        >
                          Use →
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="users-panel-footer">
            <p>💡 Click <strong>Use →</strong> to auto-fill the email. Password for all demo accounts: <code>chef123</code></p>
          </div>
        </div>
      </div>
    </div>
  );
}
