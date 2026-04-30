import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">🍛 RecipeNest</span>
          <p>Nepal's premier chef portal — celebrating authentic Nepali cuisine and culinary traditions.</p>
        </div>

        <div className="footer-links">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/chefs">Chefs</Link>
          <Link to="/recipes">Recipes</Link>
        </div>

        <div className="footer-links">
          <h4>Account</h4>
          <Link to="/login">Chef Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/admin/login">Admin</Link>
        </div>

        <div className="footer-links">
          <h4>Cuisine Types</h4>
          <span>Newari</span>
          <span>Himalayan</span>
          <span>Traditional Nepali</span>
          <span>Eastern Nepali</span>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} RecipeNest – Chef Portal. Built with ❤️ for Nepali cuisine.</p>
      </div>
    </footer>
  );
}
