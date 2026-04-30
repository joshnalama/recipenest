import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import RecipeCard from '../components/RecipeCard';
import './ChefProfile.css';

export default function ChefProfile() {
  const { id } = useParams();
  const [chef,    setChef]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');

  useEffect(() => {
    api.get(`/chefs/${id}`)
      .then(res => setChef(res.data))
      .catch(() => setError('Chef not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>;
  if (error)   return <div className="container section"><div className="alert alert-danger">{error}</div></div>;
  if (!chef)   return null;

  const avatar = chef.profile_image ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(chef.name)}&background=e85d04&color=fff&size=300`;

  return (
    <div className="chef-profile-page">
      {/* ── Profile Header ── */}
      <div className="chef-profile-header">
        <div className="container chef-profile-header-inner">
          <div className="chef-profile-avatar-wrap">
            <img src={avatar} alt={chef.name} className="chef-profile-avatar" />
          </div>
          <div className="chef-profile-info">
            <h1>{chef.name}</h1>
            {chef.specialty && <span className="badge badge-primary chef-specialty">{chef.specialty}</span>}
            <div className="chef-profile-meta">
              {chef.location && <span>📍 {chef.location}</span>}
              {chef.phone    && <span>📞 {chef.phone}</span>}
              {chef.email    && <span>✉️ {chef.email}</span>}
            </div>
            {chef.bio && <p className="chef-profile-bio">{chef.bio}</p>}
            <div className="chef-profile-stats">
              <div className="chef-stat">
                <span className="chef-stat-num">{chef.recipes?.length || 0}</span>
                <span>Recipes</span>
              </div>
              <div className="chef-stat">
                <span className="chef-stat-num">
                  {chef.created_at ? new Date(chef.created_at).getFullYear() : '—'}
                </span>
                <span>Joined</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Recipes ── */}
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>{chef.name.split(' ')[0]}'s Recipes</h2>
            <div className="divider" />
          </div>

          {chef.recipes && chef.recipes.length > 0 ? (
            <div className="recipes-grid">
              {chef.recipes.map(r => (
                <RecipeCard key={r.id} recipe={{ ...r, chef_name: chef.name, chef_id: chef.id }} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="icon">🍽️</div>
              <h3>No recipes yet</h3>
              <p>This chef hasn't added any recipes.</p>
            </div>
          )}

          <div className="text-center mt-3">
            <Link to="/chefs" className="btn btn-outline">← Back to Chefs</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
