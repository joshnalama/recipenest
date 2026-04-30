import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [chef, setChef]     = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem('chefToken');
    const stored = localStorage.getItem('chefData');
    if (token && stored) {
      try {
        setChef(JSON.parse(stored));
      } catch {
        localStorage.removeItem('chefToken');
        localStorage.removeItem('chefData');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    const { token, chef: chefData } = res.data;
    localStorage.setItem('chefToken', token);
    localStorage.setItem('chefData', JSON.stringify(chefData));
    setChef(chefData);
    return chefData;
  };

  const logout = () => {
    localStorage.removeItem('chefToken');
    localStorage.removeItem('chefData');
    setChef(null);
  };

  const updateChef = (data) => {
    const updated = { ...chef, ...data };
    localStorage.setItem('chefData', JSON.stringify(updated));
    setChef(updated);
  };

  return (
    <AuthContext.Provider value={{ chef, loading, login, logout, updateChef }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
