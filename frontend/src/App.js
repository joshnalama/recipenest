import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layout
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Public Pages
import Home        from './pages/Home';
import Chefs       from './pages/Chefs';
import ChefProfile from './pages/ChefProfile';
import Recipes     from './pages/Recipes';
import RecipeDetail from './pages/RecipeDetail';

// Auth Pages
import Login    from './pages/Login';
import Register from './pages/Register';

// Chef Dashboard
import ChefDashboard from './pages/chef/ChefDashboard';
import MyRecipes     from './pages/chef/MyRecipes';
import AddRecipe     from './pages/chef/AddRecipe';
import EditRecipe    from './pages/chef/EditRecipe';
import ChefProfile2  from './pages/chef/ChefProfileEdit';

// Admin Pages
import AdminLogin     from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminChefs     from './pages/admin/AdminChefs';
import AdminRecipes   from './pages/admin/AdminRecipes';
import AdminReported  from './pages/admin/AdminReported';

// Context
import { AuthProvider, useAuth } from './context/AuthContext';
import { AdminAuthProvider, useAdminAuth } from './context/AdminAuthContext';

/* ── Protected Route Wrappers ─────────────────────────────────────────────── */
function PrivateRoute({ children }) {
  const { chef } = useAuth();
  return chef ? children : <Navigate to="/login" replace />;
}

function AdminRoute({ children }) {
  const { admin } = useAdminAuth();
  return admin ? children : <Navigate to="/admin/login" replace />;
}

/* ── App Shell ────────────────────────────────────────────────────────────── */
function AppShell() {
  return (
    <Router>
      <Navbar />
      <main style={{ minHeight: 'calc(100vh - 140px)' }}>
        <Routes>
          {/* Public */}
          <Route path="/"              element={<Home />} />
          <Route path="/chefs"         element={<Chefs />} />
          <Route path="/chefs/:id"     element={<ChefProfile />} />
          <Route path="/recipes"       element={<Recipes />} />
          <Route path="/recipes/:id"   element={<RecipeDetail />} />
          <Route path="/login"         element={<Login />} />
          <Route path="/register"      element={<Register />} />

          {/* Chef Dashboard */}
          <Route path="/dashboard"         element={<PrivateRoute><ChefDashboard /></PrivateRoute>} />
          <Route path="/dashboard/recipes" element={<PrivateRoute><MyRecipes /></PrivateRoute>} />
          <Route path="/dashboard/recipes/add"     element={<PrivateRoute><AddRecipe /></PrivateRoute>} />
          <Route path="/dashboard/recipes/edit/:id" element={<PrivateRoute><EditRecipe /></PrivateRoute>} />
          <Route path="/dashboard/profile" element={<PrivateRoute><ChefProfile2 /></PrivateRoute>} />

          {/* Admin */}
          <Route path="/admin/login"     element={<AdminLogin />} />
          <Route path="/admin"           element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/chefs"     element={<AdminRoute><AdminChefs /></AdminRoute>} />
          <Route path="/admin/recipes"   element={<AdminRoute><AdminRecipes /></AdminRoute>} />
          <Route path="/admin/reported"  element={<AdminRoute><AdminReported /></AdminRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default function App() {
  return (
    <AdminAuthProvider>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </AdminAuthProvider>
  );
}
