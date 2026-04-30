import React from 'react';
import { Link } from 'react-router-dom';
import './ChefCard.css';

export default function ChefCard({ chef }) {
  const avatar = chef.profile_image ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(chef.name)}&background=e85d04&color=fff&size=200`;

  return (
    <div className="chef-card card">
      <div className="chef-card-img-wrap">
        <img src={avatar} alt={chef.name} className="chef-card-img" />
        <div className="chef-card-overlay">
          <Link to={`/chefs/${chef.id}`} className="btn btn-primary btn-sm">View Profile</Link>
        </div>
      </div>
      <div className="chef-card-body">
        <h3 className="chef-card-name">{chef.name}</h3>
        {chef.specialty && (
          <span className="badge badge-primary chef-card-specialty">{chef.specialty}</span>
        )}
        {chef.location && (
          <p className="chef-card-location">📍 {chef.location}</p>
        )}
        {chef.bio && (
          <p className="chef-card-bio">{chef.bio.length > 100 ? chef.bio.slice(0, 100) + '…' : chef.bio}</p>
        )}
        <div className="chef-card-footer">
          <span className="chef-card-recipes">🍽️ {chef.recipe_count || 0} Recipes</span>
          <Link to={`/chefs/${chef.id}`} className="chef-card-link">View Profile →</Link>
        </div>
      </div>
    </div>
  );
}
