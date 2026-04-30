import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import './ChefDashboard.css';

export default function ChefProfileEdit() {
  const { chef, updateChef } = useAuth();
  const [form, setForm] = useState({
    name:          chef.name          || '',
    bio:           chef.bio           || '',
    specialty:     chef.specialty     || '',
    location:      chef.location      || '',
    phone:         chef.phone         || '',
    profile_image: chef.profile_image || '',
  });
  const [success, setSuccess] = useState('');
  const [error,   setError]   = useState('');
  const [saving,  setSaving]  = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    setSaving(true);
    try {
      const res = await api.put('/auth/profile', form);
      updateChef(res.data.chef);
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const avatar = form.profile_image ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(form.name)}&background=e85d04&color=fff&size=200`;

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div className="container">
          <h1>Edit Profile</h1>
          <p>Update your chef information</p>
        </div>
      </div>

      <div className="container dashboard-body">
        <aside className="dashboard-sidebar">
          <div className="sidebar-profile">
            <img src={avatar} alt={chef.name} className="sidebar-avatar" />
            <h3>{chef.name}</h3>
          </div>
          <nav className="sidebar-nav">
            <Link to="/dashboard"             className="sidebar-link">📊 Overview</Link>
            <Link to="/dashboard/recipes"     className="sidebar-link">🍽️ My Recipes</Link>
            <Link to="/dashboard/recipes/add" className="sidebar-link">➕ Add Recipe</Link>
            <Link to="/dashboard/profile"     className="sidebar-link active">👤 Edit Profile</Link>
          </nav>
        </aside>

        <main className="dashboard-main">
          <div className="dash-section">
            <h2>Profile Information</h2>
            {success && <div className="alert alert-success">{success}</div>}
            {error   && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="profile-form-grid">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" name="name" className="form-control"
                    value={form.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Specialty</label>
                  <input type="text" name="specialty" className="form-control"
                    placeholder="e.g. Newari Cuisine"
                    value={form.specialty} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <input type="text" name="location" className="form-control"
                    placeholder="e.g. Kathmandu, Nepal"
                    value={form.location} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input type="text" name="phone" className="form-control"
                    placeholder="+977-98XXXXXXXX"
                    value={form.phone} onChange={handleChange} />
                </div>
                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label>Profile Image URL</label>
                  <input type="url" name="profile_image" className="form-control"
                    placeholder="https://…"
                    value={form.profile_image} onChange={handleChange} />
                  {form.profile_image && (
                    <img src={form.profile_image} alt="Preview"
                      style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', marginTop: 10 }}
                      onError={e => { e.target.style.display = 'none'; }}
                    />
                  )}
                </div>
                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label>Bio</label>
                  <textarea name="bio" className="form-control" rows={4}
                    placeholder="Tell us about your culinary journey…"
                    value={form.bio} onChange={handleChange} />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving…' : '✅ Save Changes'}
                </button>
                <Link to="/dashboard" className="btn btn-outline">Cancel</Link>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
