// Main App Component
import React, { useState, useEffect, useContext } from 'react';
import Login from './pages/auth/Login';
import Dashboard from './pages/admin/Dashboard';
import MenuManagement from './pages/admin/MenuManagement';
import StaffManagement from './pages/admin/StaffManagement';
import Reports from './pages/admin/Reports';
import Tables from './pages/waiter/Tables';
import NewOrder from './pages/waiter/NewOrder';
import OrderList from './pages/waiter/OrderList';
import Checkout from './pages/cashier/Checkout';
import Payments from './pages/cashier/Payments';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { AuthProvider, AuthContext } from './pages/context/AuthContext';
export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  return (
    <AuthProvider>
      <AuthContext.Consumer>
        {({ user, login }) => {
          if (!user) {
            return <Login onLogin={login} />;
          }

          const renderPage = () => {
            switch (currentPage) {
              case 'dashboard':
                return <Dashboard />;
              case 'menu':
                return <MenuManagement />;
              case 'staff':
                return <StaffManagement />;
              case 'reports':
                return <Reports />;
              case 'tables':
                return <Tables />;
              case 'newOrder':
                return <NewOrder />;
              case 'orderList':
                return <OrderList />;
              case 'checkout':
                return <Checkout />;
              case 'payments':
                return <Payments />;
              default:
                return <Dashboard />;
            }
          };

          return (
            <div className="min-h-screen bg-gray-50">
              <Navbar />
              <div className="flex">
                <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
                <main className="flex-1 lg:ml-64">
                  {renderPage()}
                </main>
              </div>
            </div>
          );
        }}
      </AuthContext.Consumer>
    </AuthProvider>
  );
}