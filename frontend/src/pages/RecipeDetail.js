import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import './RecipeDetail.css';

const FALLBACK_IMG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='400' viewBox='0 0 1200 400'%3E%3Crect width='1200' height='400' fill='%231a1a2e'/%3E%3Ctext x='50%25' y='45%25' font-family='sans-serif' font-size='60' text-anchor='middle' fill='%23e85d04'%3E%F0%9F%8D%BD%3C/text%3E%3Ctext x='50%25' y='65%25' font-family='sans-serif' font-size='20' text-anchor='middle' fill='%23666'%3ERecipe Image%3C/text%3E%3C/svg%3E`;

export default function RecipeDetail() {
  const { id } = useParams();
  const [recipe,  setRecipe]  = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');
  const [reported, setReported] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [showReport, setShowReport] = useState(false);

  useEffect(() => {
    api.get(`/recipes/${id}`)
      .then(res => setRecipe(res.data))
      .catch(() => setError('Recipe not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleReport = async () => {
    if (!reportReason.trim()) return;
    await api.post(`/recipes/${id}/report`, { reason: reportReason });
    setReported(true);
    setShowReport(false);
  };

  const shareUrl  = window.location.href;
  const shareText = recipe ? `Check out this Nepali recipe: ${recipe.title}` : '';
  const shareOn = (platform) => {
    const urls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      twitter:  `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`,
    };
    window.open(urls[platform], '_blank', 'width=600,height=400');
  };

  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>;
  if (error)   return <div className="container section"><div className="alert alert-danger">{error}</div></div>;
  if (!recipe) return null;

  let ingredients = [];
  try { ingredients = JSON.parse(recipe.ingredients); } catch { ingredients = [recipe.ingredients]; }

  return (
    <div className="recipe-detail-page">
      {/* ── Hero ── */}
      <div className="recipe-detail-hero" style={{
        backgroundImage: `url(${recipe.image_url || FALLBACK_IMG})`
      }}>
        <div className="recipe-detail-hero-overlay" />
        <div className="container recipe-detail-hero-content">
          <div className="recipe-detail-badges">
            {recipe.category   && <span className="badge badge-primary">{recipe.category}</span>}
            {recipe.difficulty && <span className={`badge ${recipe.difficulty === 'Easy' ? 'badge-success' : recipe.difficulty === 'Hard' ? 'badge-danger' : 'badge-warning'}`}>{recipe.difficulty}</span>}
          </div>
          <h1>{recipe.title}</h1>
          <div className="recipe-detail-meta">
            {recipe.chef_name    && <span>👨‍🍳 <Link to={`/chefs/${recipe.chef_id}`}>{recipe.chef_name}</Link></span>}
            {recipe.cooking_time && <span>⏱ {recipe.cooking_time}</span>}
            {recipe.chef_location && <span>📍 {recipe.chef_location}</span>}
          </div>
        </div>
      </div>

      {/* ── Content ── */}
      <section className="section">
        <div className="container recipe-detail-body">
          {/* Left */}
          <div className="recipe-detail-main">
            {recipe.description && (
              <div className="recipe-section">
                <h2>About This Recipe</h2>
                <p>{recipe.description}</p>
              </div>
            )}

            <div className="recipe-section">
              <h2>🥘 Ingredients</h2>
              <ul className="ingredients-list">
                {ingredients.map((ing, i) => (
                  <li key={i}><span className="ing-dot">●</span>{ing}</li>
                ))}
              </ul>
            </div>

            <div className="recipe-section">
              <h2>📋 Instructions</h2>
              <div className="instructions-text">
                {recipe.instructions.split('\n').map((step, i) => (
                  step.trim() ? <p key={i} className="instruction-step">{step}</p> : null
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="recipe-detail-sidebar">
            <div className="sidebar-card">
              <h3>Recipe Info</h3>
              <div className="info-row"><span>Category</span><strong>{recipe.category || '—'}</strong></div>
              <div className="info-row"><span>Difficulty</span><strong>{recipe.difficulty || '—'}</strong></div>
              <div className="info-row"><span>Cook Time</span><strong>{recipe.cooking_time || '—'}</strong></div>
              <div className="info-row"><span>Chef</span><strong>{recipe.chef_name || '—'}</strong></div>
            </div>

            <div className="sidebar-card">
              <h3>Share Recipe</h3>
              <div className="share-buttons">
                <button className="share-big fb" onClick={() => shareOn('facebook')}>Facebook</button>
                <button className="share-big tw" onClick={() => shareOn('twitter')}>Twitter / X</button>
                <button className="share-big wa" onClick={() => shareOn('whatsapp')}>WhatsApp</button>
              </div>
            </div>

            <div className="sidebar-card">
              {reported ? (
                <div className="alert alert-success">Recipe reported. Thank you!</div>
              ) : showReport ? (
                <>
                  <h3>Report Recipe</h3>
                  <textarea
                    className="form-control"
                    rows={3}
                    placeholder="Reason for reporting…"
                    value={reportReason}
                    onChange={e => setReportReason(e.target.value)}
                  />
                  <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                    <button className="btn btn-danger btn-sm" onClick={handleReport}>Submit</button>
                    <button className="btn btn-outline btn-sm" onClick={() => setShowReport(false)}>Cancel</button>
                  </div>
                </>
              ) : (
                <button className="btn btn-outline btn-sm" onClick={() => setShowReport(true)}>⚠️ Report Recipe</button>
              )}
            </div>

            <Link to="/recipes" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
              ← Back to Recipes
            </Link>
          </aside>
        </div>
      </section>
    </div>
  );
}
