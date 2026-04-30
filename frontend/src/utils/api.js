import axios from 'axios';

// Base API instance pointing at the Express backend
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach chef JWT token to every request if present
api.interceptors.request.use((config) => {
  // Admin routes use admin token
  if (config.url && config.url.startsWith('/admin')) {
    const adminToken = localStorage.getItem('adminToken');
    if (adminToken) config.headers.Authorization = `Bearer ${adminToken}`;
  } else {
    const chefToken = localStorage.getItem('chefToken');
    if (chefToken) config.headers.Authorization = `Bearer ${chefToken}`;
  }
  return config;
});

export default api;
