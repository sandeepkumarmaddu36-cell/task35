import React from 'react';
import './OrderConfirm.css';

const OrderConfirm = ({ order, onViewTracking, onViewInvoice }) => {
  return (
    <div className="order-confirm-container">
      <div className="confirm-header">
        <div className="success-icon">✅</div>
        <h1>Order Confirmed!</h1>
        <p className="order-number">Order # {order?.orderNumber || 'OR-123456'}</p>
      </div>

      <div className="order-summary">
        <h2>Order Summary</h2>
        <div className="summary-grid">
          <div className="summary-item">
            <span className="label">Order Date:</span>
            <span className="value">{order?.orderDate || 'Nov 15, 2023'}</span>
          </div>
          <div className="summary-item">
            <span className="label">Total Amount:</span>
            <span className="value">${parseFloat(order?.total)?.toFixed(2) || '0.00'}</span>
          </div>
          <div className="summary-item">
            <span className="label">Payment Method:</span>
            <span className="value">{order?.paymentMethod || 'Credit Card'}</span>
          </div>
          <div className="summary-item">
            <span className="label">Shipping Address:</span>
            <span className="value">
              {order?.shippingAddress
                ? `${order.shippingAddress.fullName}, ${order.shippingAddress.address}, ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zipCode}, ${order.shippingAddress.country}`
                : '123 Main St, City, State 12345'
              }
            </span>
          </div>
        </div>
      </div>

      <div className="order-items">
        <h3>Items Ordered</h3>
        {order?.items?.map(item => (
          <div key={item.id} className="order-item">
            <img src={item.image} alt={item.name} />
            <div className="item-details">
              <h4>{item.name}</h4>
              <p>Quantity: {item.quantity}</p>
              <p>${item.price.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="action-buttons">
        <button onClick={onViewTracking} className="btn-primary">
          Track Your Order
        </button>
        <button onClick={onViewInvoice} className="btn-secondary">
          Download Invoice
        </button>
      </div>
    </div>
  );
};

export default OrderConfirm;