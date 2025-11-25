import React from 'react';
import './Footer.css';

const Footer = ({ onNavigate }) => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <div className="footer-logo">
            <span className="logo-icon">🛍️</span>
            <span className="logo-text">ShopApp</span>
          </div>
          <p className="footer-description">
            Your one-stop destination for amazing products at unbeatable prices. 
            Shop with confidence and style.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><button onClick={() => onNavigate('home')}>Home</button></li>
            <li><button onClick={() => onNavigate('products')}>Products</button></li>
            <li><button onClick={() => onNavigate('cart')}>Cart</button></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Customer Service</h3>
          <ul className="footer-links">
            <li><button>Contact Us</button></li>
            <li><button>Shipping Info</button></li>
            <li><button>Returns</button></li>
            <li><button>FAQ</button></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Info</h3>
          <div className="contact-info">
            <p>📧 support@shopapp.com</p>
            <p>📞 +1 (555) 123-4567</p>
            <p>📍 123 Business Street, City, State 12345</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2023 ShopApp. All rights reserved.</p>
        <div className="footer-bottom-links">
          <button>Privacy Policy</button>
          <button>Terms of Service</button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;