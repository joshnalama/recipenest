import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';

export default function AdminSidebar() {
  const { logout } = useAdminAuth();
  const navigate   = useNavigate();
  const { pathname } = useLocation();

  const handleLogout = () => { logout(); navigate('/admin/login'); };
  const isActive = (path) => pathname === path ? 'admin-nav-link active' : 'admin-nav-link';

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-brand">🛡️ Admin Panel</div>
      <nav className="admin-nav">
        <Link to="/admin"          className={isActive('/admin')}>📊 Dashboard</Link>
        <Link to="/admin/chefs"    className={isActive('/admin/chefs')}>👨‍🍳 Chefs</Link>
        <Link to="/admin/recipes"  className={isActive('/admin/recipes')}>🍽️ Recipes</Link>
        <Link to="/admin/reported" className={isActive('/admin/reported')}>⚠️ Reported</Link>
        <button className="admin-nav-link logout" onClick={handleLogout}>🚪 Logout</button>
      </nav>
    </aside>
  );
}
