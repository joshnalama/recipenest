import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import './Auth.css';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    bio: '', specialty: '', location: '', phone: ''
  });
  const [error,   setError]   = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (form.password !== form.confirmPassword) {
      return setError('Passwords do not match.');
    }
    if (form.password.length < 6) {
      return setError('Password must be at least 6 characters.');
    }
    setLoading(true);
    try {
      await api.post('/auth/register', {
        name: form.name, email: form.email, password: form.password,
        bio: form.bio, specialty: form.specialty, location: form.location, phone: form.phone
      });
      setSuccess('Registration successful! Your account is pending admin approval. You will be able to login once approved.');
      setTimeout(() => navigate('/login'), 4000);
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card auth-card-wide">
        <div className="auth-header">
          <span className="auth-icon">👨‍🍳</span>
          <h2>Join RecipeNest</h2>
          <p>Create your chef profile and share your recipes</p>
        </div>

        {error   && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="auth-grid">
            <div className="form-group">
              <label>Full Name *</label>
              <input type="text" name="name" className="form-control"
                placeholder="Ramesh Shrestha" value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Email Address *</label>
              <input type="email" name="email" className="form-control"
                placeholder="your@email.com" value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Password *</label>
              <input type="password" name="password" className="form-control"
                placeholder="Min. 6 characters" value={form.password} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Confirm Password *</label>
              <input type="password" name="confirmPassword" className="form-control"
                placeholder="Repeat password" value={form.confirmPassword} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Specialty</label>
              <input type="text" name="specialty" className="form-control"
                placeholder="e.g. Newari Cuisine" value={form.specialty} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input type="text" name="location" className="form-control"
                placeholder="e.g. Kathmandu, Nepal" value={form.location} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input type="text" name="phone" className="form-control"
                placeholder="+977-98XXXXXXXX" value={form.phone} onChange={handleChange} />
            </div>
          </div>
          <div className="form-group">
            <label>Bio</label>
            <textarea name="bio" className="form-control" rows={3}
              placeholder="Tell us about yourself and your culinary journey…"
              value={form.bio} onChange={handleChange} />
          </div>
          <button type="submit" className="btn btn-primary auth-submit" disabled={loading}>
            {loading ? 'Creating Account…' : 'Create Account'}
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Sign in</Link></p>
        </div>
      </div>
    </div>
  );
}
