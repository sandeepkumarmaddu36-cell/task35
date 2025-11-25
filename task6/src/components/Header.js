import React from 'react';
import './Header.css';

const Header = ({ user, cartItemCount, onToggleSidebar, onNavigate, onLogout }) => {
  return (
    <header className="header">
      <div className="header-left">
        <button className="sidebar-toggle" onClick={onToggleSidebar}>
          ☰
        </button>
        <div className="logo" onClick={() => onNavigate('home')}>
          <span className="logo-icon">🛍️</span>
          <span className="logo-text">ShopApp</span>
        </div>
      </div>

      <div className="header-center">
        <nav className="header-nav">
          <button 
            onClick={() => onNavigate('home')} 
            className="nav-link"
          >
            Home
          </button>
          <button 
            onClick={() => onNavigate('products')} 
            className="nav-link"
          >
            Products
          </button>
          <button 
            onClick={() => onNavigate('cart')} 
            className="nav-link"
          >
            Cart ({cartItemCount})
          </button>
        </nav>
      </div>

      <div className="header-right">
        <div className="user-info">
          <span className="welcome-text">Welcome, {user?.name || 'User'}</span>
          <div className="user-actions">
            <button 
              onClick={onLogout}
              className="logout-btn"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;