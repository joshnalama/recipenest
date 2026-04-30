import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import ChefCard from '../components/ChefCard';
import RecipeCard from '../components/RecipeCard';
import './Home.css';

export default function Home() {
  const [chefs,   setChefs]   = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/chefs'), api.get('/recipes')])
      .then(([c, r]) => {
        setChefs(c.data.slice(0, 4));
        setRecipes(r.data.slice(0, 6));
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home">
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <span className="hero-tag">🇳🇵 Nepal's Premier Chef Portal</span>
          <h1>Discover Authentic<br /><span>Nepali Cuisine</span></h1>
          <p>
            Explore recipes from talented Nepali chefs — from traditional Dal Bhat to
            festive Yomari, Momo, Sel Roti and beyond.
          </p>
          <div className="hero-btns">
            <Link to="/recipes" className="btn btn-primary btn-lg">Explore Recipes</Link>
            <Link to="/chefs"   className="btn btn-outline btn-lg hero-btn-outline">Meet the Chefs</Link>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="stats-bar">
        <div className="container stats-inner">
          <div className="stat"><span className="stat-num">{chefs.length}+</span><span>Expert Chefs</span></div>
          <div className="stat"><span className="stat-num">{recipes.length}+</span><span>Authentic Recipes</span></div>
          <div className="stat"><span className="stat-num">10+</span><span>Cuisine Styles</span></div>
          <div className="stat"><span className="stat-num">🇳🇵</span><span>100% Nepali</span></div>
        </div>
      </section>

      {/* ── Featured Chefs ── */}
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>Featured Chefs</h2>
            <p>Meet our talented Nepali culinary experts sharing their heritage through food.</p>
            <div className="divider" />
          </div>
          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /></div>
          ) : (
            <div className="chefs-grid">
              {chefs.map(c => <ChefCard key={c.id} chef={c} />)}
            </div>
          )}
          <div className="text-center mt-3">
            <Link to="/chefs" className="btn btn-outline">View All Chefs →</Link>
          </div>
        </div>
      </section>

      {/* ── Featured Recipes ── */}
      <section className="section bg-light-section">
        <div className="container">
          <div className="section-heading">
            <h2>Popular Recipes</h2>
            <p>From hearty Dal Bhat to delicate Yomari — authentic flavours of Nepal.</p>
            <div className="divider" />
          </div>
          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /></div>
          ) : (
            <div className="recipes-grid">
              {recipes.map(r => <RecipeCard key={r.id} recipe={r} />)}
            </div>
          )}
          <div className="text-center mt-3">
            <Link to="/recipes" className="btn btn-outline">View All Recipes →</Link>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="container cta-inner">
          <div className="cta-text">
            <h2>Are You a Nepali Chef?</h2>
            <p>Join RecipeNest and share your culinary heritage with the world. Create your profile, upload recipes, and connect with food lovers.</p>
          </div>
          <div className="cta-btns">
            <Link to="/register" className="btn btn-primary btn-lg">Join as Chef</Link>
            <Link to="/recipes"  className="btn btn-outline btn-lg cta-outline">Browse Recipes</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
