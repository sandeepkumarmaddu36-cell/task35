import React, { useState, useEffect } from 'react';
import './OrderTracking.css';

const OrderTracking = ({ order }) => {
  const [currentStatus, setCurrentStatus] = useState('confirmed');
  
  const trackingSteps = [
    { 
      id: 'confirmed', 
      title: 'Order Confirmed', 
      description: 'Your order has been confirmed',
      icon: '✅',
      date: 'Nov 15, 2023 10:30 AM'
    },
    { 
      id: 'processing', 
      title: 'Processing', 
      description: 'Your order is being processed',
      icon: '📦',
      date: 'Nov 15, 2023 02:15 PM'
    },
    { 
      id: 'shipped', 
      title: 'Shipped', 
      description: 'Your order has been shipped',
      icon: '🚚',
      date: 'Nov 16, 2023 09:45 AM'
    },
    { 
      id: 'out_for_delivery', 
      title: 'Out for Delivery', 
      description: 'Your order is out for delivery',
      icon: '📮',
      date: 'Expected Nov 18, 2023'
    },
    { 
      id: 'delivered', 
      title: 'Delivered', 
      description: 'Your order has been delivered',
      icon: '🏠',
      date: 'Not yet delivered'
    }
  ];

  useEffect(() => {
    // Simulate status updates
    const timer = setTimeout(() => {
      setCurrentStatus('processing');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="order-tracking-container">
      <div className="tracking-header">
        <h1>Track Your Order</h1>
        <p className="order-id">Order # {order?.orderNumber || 'OR-123456'}</p>
      </div>

      <div className="tracking-timeline">
        {trackingSteps.map((step, index) => (
          <div 
            key={step.id} 
            className={`timeline-step ${step.id === currentStatus ? 'active' : ''} ${
              trackingSteps.findIndex(s => s.id === currentStatus) > index ? 'completed' : ''
            }`}
          >
            <div className="step-icon">{step.icon}</div>
            <div className="step-content">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <span className="step-date">{step.date}</span>
            </div>
            {index < trackingSteps.length - 1 && <div className="timeline-connector"></div>}
          </div>
        ))}
      </div>

      <div className="delivery-info">
        <h2>Delivery Information</h2>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Estimated Delivery:</span>
            <span className="info-value">November 18, 2023</span>
          </div>
          <div className="info-item">
            <span className="info-label">Carrier:</span>
            <span className="info-value">ShopApp Logistics</span>
          </div>
          <div className="info-item">
            <span className="info-label">Tracking Number:</span>
            <span className="info-value">TRK-789456123</span>
          </div>
          <div className="info-item">
            <span className="info-label">Shipping Address:</span>
            <span className="info-value">
              {order?.shippingAddress
                ? `${order.shippingAddress.fullName}, ${order.shippingAddress.address}, ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zipCode}, ${order.shippingAddress.country}`
                : '123 Main St, City, State 12345'
              }
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;