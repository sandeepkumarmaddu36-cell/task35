import React from 'react';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose, user, onNavigate, currentView, cartItemCount, onLogout }) => {
  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}
      
      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <div className="user-profile">
            <div className="user-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div className="user-details">
              <h3>{user?.name || 'User'}</h3>
              <p>{user?.email || 'user@example.com'}</p>
            </div>
          </div>
          <button className="close-sidebar" onClick={onClose}>
            ×
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section">
            <h4>Main Menu</h4>
            <button 
              onClick={() => onNavigate('home')} 
              className={`nav-item ${currentView === 'home' ? 'active' : ''}`}
            >
              <span className="nav-icon">🏠</span>
              <span>Home</span>
            </button>
            <button 
              onClick={() => onNavigate('products')} 
              className={`nav-item ${currentView === 'products' ? 'active' : ''}`}
            >
              <span className="nav-icon">📦</span>
              <span>Products</span>
            </button>
            <button 
              onClick={() => onNavigate('cart')} 
              className={`nav-item ${currentView === 'cart' ? 'active' : ''}`}
            >
              <span className="nav-icon">🛒</span>
              <span>Shopping Cart</span>
              {cartItemCount > 0 && (
                <span className="cart-badge">{cartItemCount}</span>
              )}
            </button>
          </div>

          <div className="nav-section">
            <h4>Orders</h4>
            <button
              onClick={() => onNavigate('order-confirm')}
              className={`nav-item ${currentView === 'order-confirm' ? 'active' : ''}`}
            >
              <span className="nav-icon">✅</span>
              <span>Order Confirmation</span>
            </button>
            <button
              onClick={() => onNavigate('tracking')}
              className={`nav-item ${currentView === 'tracking' ? 'active' : ''}`}
            >
              <span className="nav-icon">🚚</span>
              <span>Track Order</span>
            </button>
            <button
              onClick={() => onNavigate('invoice')}
              className={`nav-item ${currentView === 'invoice' ? 'active' : ''}`}
            >
              <span className="nav-icon">🧾</span>
              <span>Invoice</span>
            </button>
            <button
              onClick={() => onNavigate('order-history')}
              className={`nav-item ${currentView === 'order-history' ? 'active' : ''}`}
            >
              <span className="nav-icon">🛒</span>
              <span>Order History</span>
            </button>
            <button
              onClick={() => onNavigate('wishlist')}
              className={`nav-item ${currentView === 'wishlist' ? 'active' : ''}`}
            >
              <span className="nav-icon">❤️</span>
              <span>Wishlist</span>
            </button>
            <button
              onClick={() => onNavigate('notifications')}
              className={`nav-item ${currentView === 'notifications' ? 'active' : ''}`}
            >
              <span className="nav-icon">🔔</span>
              <span>Notifications</span>
            </button>
          </div>

          <div className="nav-section">
            <h4>Account</h4>
            <button
              onClick={() => onNavigate('profile')}
              className={`nav-item ${currentView === 'profile' ? 'active' : ''}`}
            >
              <span className="nav-icon">👤</span>
              <span>Profile</span>
            </button>
            <button
              onClick={() => onNavigate('settings')}
              className={`nav-item ${currentView === 'settings' ? 'active' : ''}`}
            >
              <span className="nav-icon">⚙️</span>
              <span>Settings</span>
            </button>
            <button
              onClick={onLogout}
              className="nav-item logout-btn"
            >
              <span className="nav-icon">🚪</span>
              <span>Logout</span>
            </button>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;