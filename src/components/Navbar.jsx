// Navbar Component
import React from 'react';
import { useAuth } from '../pages/context/AuthContext';
import { UtensilsCrossed, LogOut } from 'lucide-react';
const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-linear-to-r from-orange-600 to-red-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <UtensilsCrossed className="w-8 h-8" />
            <span className="text-xl font-bold">Restaurant POS</span>
          </div>
          
          {user && (
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-semibold">{user.name}</p>
                <p className="text-xs text-orange-100">{user.role}</p>
              </div>
              <button
                onClick={logout}
                className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
export default Navbar;