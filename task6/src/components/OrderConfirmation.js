import React from 'react';
import './OrderConfirmation.css';

const OrderConfirmation = ({ order, user, onLogout, onNavigate, cartItemCount }) => {
  return (
    <div className="order-confirmation-container">
      <nav className="navbar">
        <div className="nav-brand">ShopApp</div>
        <div className="nav-items">
          <button onClick={() => onNavigate('home')} className="nav-btn">Home</button>
          <button onClick={() => onNavigate('products')} className="nav-btn">Products</button>
          <div className="cart-icon" onClick={() => onNavigate('cart')}>
            🛒
            {cartItemCount > 0 && <span className="cart-count">{cartItemCount}</span>}
          </div>
          <span className="welcome-text">Welcome, {user?.name}</span>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </nav>

      <div className="confirmation-content">
        <div className="confirmation-card">
          <div className="success-icon">✅</div>
          <h1>Order Confirmed!</h1>
          <p className="order-number">Order #: {order.id}</p>
          <p className="confirmation-message">
            Thank you for your purchase! We've sent a confirmation email to {user?.email}.
          </p>

          <div className="order-details">
            <h3>Order Summary</h3>
            <div className="order-items">
              {order.items.map(item => (
                <div key={item.id} className="order-item">
                  <img src={item.image} alt={item.name} />
                  <div className="item-info">
                    <h4>{item.name}</h4>
                    <p>Quantity: {item.quantity}</p>
                    <p>${item.price} each</p>
                  </div>
                  <div className="item-total">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="order-totals">
              <div className="total-row">
                <span>Total:</span>
                <span>${order.total}</span>
              </div>
            </div>
          </div>

          <div className="shipping-info">
            <h3>Shipping Address</h3>
            <p>{order.shippingAddress.fullName}</p>
            <p>{order.shippingAddress.address}</p>
            <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
            <p>{order.shippingAddress.country}</p>
          </div>

          <div className="confirmation-actions">
            <button onClick={() => onNavigate('products')} className="continue-shopping-btn">
              Continue Shopping
            </button>
            <button onClick={() => onNavigate('home')} className="home-btn">
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;