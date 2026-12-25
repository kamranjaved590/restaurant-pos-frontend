import React, { useState, createContext, useContext } from 'react';
import { Menu, X, LogOut, Users, BarChart3, ShoppingBag, DollarSign, UtensilsCrossed, Home, Plus, Minus, Trash2 } from 'lucide-react';

// Auth Context - Export the context
export const AuthContext = createContext();

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (email, password, role) => {
    setUser({ email, role, name: email.split('@')[0] });
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
