import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { chef, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const close = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        {/* Brand */}
        <Link to="/" className="navbar-brand" onClick={close}>
          <span className="brand-icon">🍛</span>
          <span className="brand-text">RecipeNest</span>
        </Link>

        {/* Hamburger */}
        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>

        {/* Links */}
        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/"        end onClick={close}>Home</NavLink>
          <NavLink to="/chefs"       onClick={close}>Chefs</NavLink>
          <NavLink to="/recipes"     onClick={close}>Recipes</NavLink>

          {chef ? (
            <>
              <NavLink to="/dashboard" onClick={close}>Dashboard</NavLink>
              <div className="navbar-user">
                <img
                  src={chef.profile_image || `https://ui-avatars.com/api/?name=${encodeURIComponent(chef.name)}&background=e85d04&color=fff`}
                  alt={chef.name}
                  className="navbar-avatar"
                />
                <span className="navbar-name">{chef.name.split(' ')[0]}</span>
                <button className="btn btn-outline btn-sm" onClick={handleLogout}>Logout</button>
              </div>
            </>
          ) : (
            <div className="navbar-auth">
              <NavLink to="/login"    className="btn btn-outline btn-sm" onClick={close}>Login</NavLink>
              <NavLink to="/register" className="btn btn-primary btn-sm" onClick={close}>Register</NavLink>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
