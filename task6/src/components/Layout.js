import React from 'react';
import Header from './Header';
import Footer from './Footer';
import Sidebar from './Sidebar';
import './Layout.css';

const Layout = ({ 
  children, 
  user, 
  cartItemCount, 
  onToggleSidebar, 
  onNavigate, 
  onLogout,
  sidebarOpen,
  onCloseSidebar,
  currentView 
}) => {
  return (
    <div className="layout">
      <Header 
        user={user}
        cartItemCount={cartItemCount}
        onToggleSidebar={onToggleSidebar}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />
      
      <Sidebar 
        isOpen={sidebarOpen}
        onClose={onCloseSidebar}
        user={user}
        onNavigate={onNavigate}
        currentView={currentView}
        cartItemCount={cartItemCount}
        onLogout={onLogout}
      />
      
      <main className="main-content">
        {children}
      </main>
      
      <Footer onNavigate={onNavigate} />
    </div>
  );
};

export default Layout;