import React from 'react';
import './Cart.css';

const Cart = ({ cart, user, onLogout, onNavigate, onUpdateQuantity, onRemoveItem, cartItemCount }) => {
  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getTaxAmount = () => {
    return (parseFloat(getTotalPrice()) * 0.08).toFixed(2);
  };

  const getGrandTotal = () => {
    return (parseFloat(getTotalPrice()) + parseFloat(getTaxAmount())).toFixed(2);
  };

  if (cart.length === 0) {
    return (
      <div className="cart-container">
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

        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your Cart is Empty</h2>
          <p>Looks like you haven't added any items to your cart yet.</p>
          <button onClick={() => onNavigate('products')} className="shop-now-btn">
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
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

      <div className="cart-content">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <p>{getTotalItems()} items in your cart</p>
        </div>

        <div className="cart-main">
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p className="cart-item-category">{item.category}</p>
                  <div className="cart-item-price">${item.price}</div>
                </div>
                <div className="cart-item-controls">
                  <div className="quantity-controls">
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                  <button 
                    onClick={() => onRemoveItem(item.id)}
                    className="remove-item-btn"
                  >
                    Remove
                  </button>
                </div>
                <div className="cart-item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal ({getTotalItems()} items):</span>
              <span>${getTotalPrice()}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="summary-row">
              <span>Tax:</span>
              <span>${getTaxAmount()}</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>${getGrandTotal()}</span>
            </div>
            <button 
              className="checkout-btn"
              onClick={() => onNavigate('checkout')}
            >
              Proceed to Checkout
            </button>
            <button onClick={() => onNavigate('products')} className="continue-shopping-btn">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;