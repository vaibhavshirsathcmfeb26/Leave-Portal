// AuthContext.jsx
// Context is used to share logged-in user data across the whole React app.
// Without context, every component would need to read localStorage manually.

import React, { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveUserSession, getToken, getRole, clearUserSession } from '../utils/authStorage';

export const AuthContext = createContext(); // global authentication

export function AuthProvider({ children }) {      // Wraps the entire React app and provides authentication data to all child components.
  const [user, setUser] = useState(null);            
  const navigate = useNavigate();

  // When page refreshes, React state resets.
  // So we restore login from localStorage if token and role are already saved.
  useEffect(() => {
    const token = getToken();
    const role = getRole();
    const storedUser = localStorage.getItem('user');

     //string back to object
    if (token && role && storedUser) {         
      setUser(JSON.parse(storedUser));
    }
  }, []); // runs one time

  function login(userData) {
    // userData comes from backend login response.
    // It contains id, name, email, role, and token.
    saveUserSession(userData.token, userData.role);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);

    // Redirect based on role.
    if (userData.role === 'admin') navigate('/admin');
    else navigate('/employee');
  }

  function logout() {
    // Clear saved login data.
    clearUserSession();
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
