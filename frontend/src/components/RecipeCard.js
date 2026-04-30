import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './RecipeCard.css';

const DIFFICULTY_COLOR = { Easy: 'badge-success', Medium: 'badge-warning', Hard: 'badge-danger' };

// Reliable inline SVG placeholder — works 100% offline, no external dependency
const FALLBACK_IMG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='250' viewBox='0 0 400 250'%3E%3Crect width='400' height='250' fill='%23f5ede6'/%3E%3Ctext x='50%25' y='45%25' font-family='sans-serif' font-size='40' text-anchor='middle' fill='%23e85d04'%3E%F0%9F%8D%BD%3C/text%3E%3Ctext x='50%25' y='65%25' font-family='sans-serif' font-size='14' text-anchor='middle' fill='%23999'%3ENo Image%3C/text%3E%3C/svg%3E`;

export default function RecipeCard({ recipe }) {
  const [expanded, setExpanded] = useState(false);

  const shareUrl = `${window.location.origin}/recipes/${recipe.id}`;
  const shareText = `Check out this amazing Nepali recipe: ${recipe.title}`;

  const shareOn = (platform) => {
    const urls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      twitter:  `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`,
    };
    window.open(urls[platform], '_blank', 'width=600,height=400');
  };

  const desc = recipe.description || '';
  const shortDesc = desc.length > 120 ? desc.slice(0, 120) + '…' : desc;

  return (
    <div className="recipe-card card">
      {/* Image */}
      <div className="recipe-card-img-wrap">
        <img
          src={recipe.image_url || FALLBACK_IMG}
          alt={recipe.title}
          className="recipe-card-img"
          onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_IMG; }}
        />
        <span className={`badge ${DIFFICULTY_COLOR[recipe.difficulty] || 'badge-dark'} recipe-card-difficulty`}>
          {recipe.difficulty}
        </span>
      </div>

      {/* Body */}
      <div className="recipe-card-body">
        <div className="recipe-card-meta">
          {recipe.category && <span className="badge badge-primary">{recipe.category}</span>}
          {recipe.cooking_time && <span className="recipe-card-time">⏱ {recipe.cooking_time}</span>}
        </div>

        <h3 className="recipe-card-title">
          <Link to={`/recipes/${recipe.id}`}>{recipe.title}</Link>
        </h3>

        {recipe.chef_name && (
          <p className="recipe-card-chef">
            👨‍🍳 <Link to={`/chefs/${recipe.chef_id}`}>{recipe.chef_name}</Link>
          </p>
        )}

        {/* Read More */}
        {desc && (
          <div className="recipe-card-desc">
            <p>{expanded ? desc : shortDesc}</p>
            {desc.length > 120 && (
              <button className="read-more-btn" onClick={() => setExpanded(!expanded)}>
                {expanded ? 'Read Less ▲' : 'Read More ▼'}
              </button>
            )}
          </div>
        )}

        {/* Social Share */}
        <div className="recipe-card-share">
          <span className="share-label">Share:</span>
          <button className="share-btn fb"  onClick={() => shareOn('facebook')}  title="Share on Facebook">f</button>
          <button className="share-btn tw"  onClick={() => shareOn('twitter')}   title="Share on Twitter">𝕏</button>
          <button className="share-btn wa"  onClick={() => shareOn('whatsapp')}  title="Share on WhatsApp">💬</button>
        </div>
      </div>
    </div>
  );
}
