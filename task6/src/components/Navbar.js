import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ isAuthenticated, user, onLogout, onToggleSidebar, cartItemCount, currentPage }) => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Left Section - Logo and Sidebar Toggle */}
        <div className="nav-left">
          {isAuthenticated && (
            <button className="sidebar-toggle" onClick={onToggleSidebar}>
              ☰
            </button>
          )}
          <Link to="/" className="nav-logo">
            <span className="logo-icon">🛍️</span>
            ShopApp
          </Link>
        </div>

        {/* Center Section - Navigation Links */}
        <div className="nav-center">
          {isAuthenticated ? (
            <div className="nav-menu">
              <Link 
                to="/" 
                className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
              >
                🏠 Home
              </Link>
              <Link 
                to="/products" 
                className={`nav-link ${currentPage === 'products' ? 'active' : ''}`}
              >
                🛍️ Products
              </Link>
              <Link 
                to="/cart" 
                className={`nav-link ${currentPage === 'cart' ? 'active' : ''}`}
              >
                🛒 Cart
                {cartItemCount > 0 && (
                  <span className="cart-badge">{cartItemCount}</span>
                )}
              </Link>
            </div>
          ) : (
            <div className="nav-menu">
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/about" className="nav-link">About</Link>
              <Link to="/contact" className="nav-link">Contact</Link>
            </div>
          )}
        </div>

        {/* Right Section - User Info and Actions */}
        <div className="nav-right">
          {isAuthenticated ? (
            <div className="user-section">
              <span className="user-welcome">
                👋 Welcome, <strong>{user?.name || user?.email?.split('@')[0]}</strong>
              </span>
              <button onClick={onLogout} className="logout-btn">
                🚪 Logout
              </button>
            </div>
          ) : (
            <div className="auth-section">
              <Link to="/login" className="login-link">
                🔐 Login
              </Link>
              <Link to="/signup" className="signup-link">
                📝 Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;