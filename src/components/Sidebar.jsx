// Sidebar Component
import React, { useState } from 'react';
import { useAuth } from '../pages/context/AuthContext';
import { Menu, X, Home, Users, BarChart3, ShoppingBag, DollarSign, UtensilsCrossed } from 'lucide-react';
const Sidebar = ({ currentPage, setCurrentPage }) => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(true);

  const adminMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'menu', label: 'Menu Management', icon: UtensilsCrossed },
    { id: 'staff', label: 'Staff Management', icon: Users },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
  ];

  const waiterMenuItems = [
    { id: 'tables', label: 'Tables', icon: Home },
    { id: 'newOrder', label: 'New Order', icon: ShoppingBag },
    { id: 'orderList', label: 'Order List', icon: BarChart3 },
  ];

  const cashierMenuItems = [
    { id: 'checkout', label: 'Checkout', icon: DollarSign },
    { id: 'payments', label: 'Payments', icon: BarChart3 },
  ];

  const menuItems = user?.role === 'admin' 
    ? adminMenuItems 
    : user?.role === 'waiter' 
    ? waiterMenuItems 
    : cashierMenuItems;

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-20 left-4 z-50 lg:hidden bg-orange-600 text-white p-2 rounded-lg shadow-lg"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      <aside
        className={`fixed top-16 left-0 h-[calc(100vh-4rem)] bg-white shadow-xl transition-transform duration-300 z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 w-64`}
      >
        <div className="p-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  if (window.innerWidth < 1024) setIsOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                  currentPage === item.id
                    ? 'bg-orange-600 text-white shadow-md'
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </aside>
    </>
  );
};
export default Sidebar;
