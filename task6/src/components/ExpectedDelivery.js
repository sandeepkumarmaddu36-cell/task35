import React from 'react';
import './ExpectedDelivery.css';

const ExpectedDelivery = ({ order }) => {
  const expectedDate = 'November 18, 2023';
  const currentDate = new Date();
  const expectedDateTime = new Date('2023-11-18');
  const daysRemaining = Math.ceil((expectedDateTime - currentDate) / (1000 * 60 * 60 * 24));

  return (
    <div className="expected-delivery-container">
      <div className="delivery-header">
        <div className="calendar-icon">📅</div>
        <h1>Expected Delivery</h1>
        <p className="order-reference">Order # {order?.orderNumber || 'OR-123456'}</p>
      </div>

      <div className="delivery-date-card">
        <div className="date-display">
          <span className="expected-label">Expected Delivery Date</span>
          <span className="delivery-date">{expectedDate}</span>
          <span className="days-remaining">
            {daysRemaining > 0 
              ? `${daysRemaining} day${daysRemaining !== 1 ? 's' : ''} remaining`
              : 'Delivery expected today'}
          </span>
        </div>
      </div>

      <div className="progress-section">
        <h2>Delivery Progress</h2>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '75%' }}></div>
        </div>
        <div className="progress-labels">
          <span>Order Placed</span>
          <span>Shipped</span>
          <span>Out for Delivery</span>
          <span>Delivered</span>
        </div>
      </div>

      <div className="delivery-details">
        <h3>Delivery Information</h3>
        <div className="details-grid">
          <div className="detail-item">
            <span className="detail-icon">🚚</span>
            <div>
              <strong>Shipping Carrier</strong>
              <p>ShopApp Logistics</p>
            </div>
          </div>
          <div className="detail-item">
            <span className="detail-icon">📞</span>
            <div>
              <strong>Contact Number</strong>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>
          <div className="detail-item">
            <span className="detail-icon">📍</span>
            <div>
              <strong>Delivery Address</strong>
              <p>
                {order?.shippingAddress
                  ? `${order.shippingAddress.fullName}, ${order.shippingAddress.address}, ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zipCode}, ${order.shippingAddress.country}`
                  : '123 Main St, City, State 12345'
                }
              </p>
            </div>
          </div>
          <div className="detail-item">
            <span className="detail-icon">⏰</span>
            <div>
              <strong>Delivery Hours</strong>
              <p>9:00 AM - 7:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      <div className="delivery-tips">
        <h3>Delivery Tips</h3>
        <ul>
          <li>• Ensure someone is available to receive the package</li>
          <li>• Keep your phone accessible for delivery updates</li>
          <li>• Check your doorstep if you miss the delivery</li>
          <li>• Contact support if delivery is delayed</li>
        </ul>
      </div>
    </div>
  );
};

export default ExpectedDelivery;