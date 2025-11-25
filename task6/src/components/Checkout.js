import { useState } from 'react';
import './Checkout.css';

const Checkout = ({ cart, user, onCheckout, onNavigate, showToast }) => {
  const [loading, setLoading] = useState(false);
  const [selectedUPI, setSelectedUPI] = useState('');
  const [showQRCode, setShowQRCode] = useState(false);
  const [qrCodeData, setQrCodeData] = useState(null);
  const [showUPIApps, setShowUPIApps] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'razorpay'
  });

  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shipping = subtotal > 500 ? 0 : 50;
  const tax = subtotal * 0.18;
  const total = subtotal + shipping + tax;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.address || !formData.city || !formData.state || !formData.pincode) {
      showToast('Please fill all the required fields', 'error');
      return;
    }

    setLoading(true);

    try {
      switch (formData.paymentMethod) {
        case 'cod':
          await handleCODOrder();
          break;
        case 'razorpay':
          await handleRazorpayPayment();
          break;
        case 'upi':
          // Show UPI apps selection instead of immediate payment
          setShowUPIApps(true);
          setLoading(false);
          return;
        case 'qr':
          await handleQRPayment();
          break;
        default:
          showToast('Please select a payment method', 'error');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      showToast('Payment failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCODOrder = async () => {
    const orderData = {
      total: total.toFixed(2),
      shippingAddress: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}`,
      paymentMethod: 'cod',
      customerInfo: {
        name: formData.name,
        email: formData.email,
        phone: formData.phone
      },
      status: 'success',
      transactionId: `COD_${Date.now()}`
    };
    
    onCheckout(orderData);
    showToast('Order placed successfully! Cash on Delivery selected.', 'success');
  };

  // UPI Payment Handlers for each app
  const handlePhonePePayment = async () => {
    setLoading(true);
    showToast('Opening PhonePe...', 'info');
    
    try {
      // Simulate PhonePe payment process
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const orderData = {
        total: total.toFixed(2),
        shippingAddress: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}`,
        paymentMethod: 'upi',
        upiApp: 'PhonePe',
        paymentId: `PHONEPE_${Date.now()}`,
        transactionId: `TXN_PHONEPE_${Date.now()}`,
        customerInfo: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone
        },
        status: 'success'
      };
      
      onCheckout(orderData);
      showToast('Payment successful via PhonePe!', 'success');
      setShowUPIApps(false);
    } catch (error) {
      showToast('PhonePe payment failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleGooglePayPayment = async () => {
    setLoading(true);
    showToast('Opening Google Pay...', 'info');
    
    try {
      // Simulate Google Pay payment process
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const orderData = {
        total: total.toFixed(2),
        shippingAddress: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}`,
        paymentMethod: 'upi',
        upiApp: 'Google Pay',
        paymentId: `GPAY_${Date.now()}`,
        transactionId: `TXN_GPAY_${Date.now()}`,
        customerInfo: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone
        },
        status: 'success'
      };
      
      onCheckout(orderData);
      showToast('Payment successful via Google Pay!', 'success');
      setShowUPIApps(false);
    } catch (error) {
      showToast('Google Pay payment failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handlePaytmPayment = async () => {
    setLoading(true);
    showToast('Opening Paytm...', 'info');
    
    try {
      // Simulate Paytm payment process
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const orderData = {
        total: total.toFixed(2),
        shippingAddress: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}`,
        paymentMethod: 'upi',
        upiApp: 'Paytm',
        paymentId: `PAYTM_${Date.now()}`,
        transactionId: `TXN_PAYTM_${Date.now()}`,
        customerInfo: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone
        },
        status: 'success'
      };
      
      onCheckout(orderData);
      showToast('Payment successful via Paytm!', 'success');
      setShowUPIApps(false);
    } catch (error) {
      showToast('Paytm payment failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleBHIMUPIPayment = async () => {
    setLoading(true);
    showToast('Opening BHIM UPI...', 'info');
    
    try {
      // Simulate BHIM UPI payment process
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const orderData = {
        total: total.toFixed(2),
        shippingAddress: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}`,
        paymentMethod: 'upi',
        upiApp: 'BHIM UPI',
        paymentId: `BHIM_${Date.now()}`,
        transactionId: `TXN_BHIM_${Date.now()}`,
        customerInfo: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone
        },
        status: 'success'
      };
      
      onCheckout(orderData);
      showToast('Payment successful via BHIM UPI!', 'success');
      setShowUPIApps(false);
    } catch (error) {
      showToast('BHIM UPI payment failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Razorpay utility functions (keep your existing ones)
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => {
        console.error('Failed to load Razorpay script');
        resolve(false);
      };
      document.body.appendChild(script);
    });
  };

  const createRazorpayOrder = async (amount) => {
    try {
      const amountInPaise = Math.round(amount * 100);
      
      const demoOrder = {
        success: true,
        order: {
          id: `order_${Date.now()}`,
          amount: amountInPaise,
          currency: 'INR',
          receipt: `receipt_${Date.now()}`
        }
      };
      
      return demoOrder;
    } catch (error) {
      console.error('Error creating Razorpay order:', error);
      throw error;
    }
  };

  const handleRazorpayPayment = async () => {
    try {
      const scriptLoaded = await loadRazorpayScript();
      
      if (!scriptLoaded) {
        showToast('Failed to load payment gateway. Please try again.', 'error');
        return;
      }

      const orderResponse = await createRazorpayOrder(total);
      
      if (!orderResponse.success) {
        showToast('Failed to create payment order', 'error');
        return;
      }

      const razorpayKey = process.env.REACT_APP_RAZORPAY_KEY_ID || 'rzp_test_1DP5mmOlF5G5ag';
      
      const options = {
        key: razorpayKey,
        amount: orderResponse.order.amount,
        currency: orderResponse.order.currency || 'INR',
        name: 'ShopApp',
        description: 'Payment for your order',
        order_id: orderResponse.order.id,
        handler: async (response) => {
          const orderData = {
            total: total.toFixed(2),
            shippingAddress: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}`,
            paymentMethod: 'razorpay',
            paymentId: response.razorpay_payment_id,
            orderId: response.razorpay_order_id,
            transactionId: `TXN_${Date.now()}`,
            customerInfo: {
              name: formData.name,
              email: formData.email,
              phone: formData.phone
            },
            status: 'success'
          };
          
          onCheckout(orderData);
          showToast('Payment successful! Order confirmed.', 'success');
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone
        },
        theme: {
          color: '#4299e1'
        },
        modal: {
          ondismiss: () => {
            showToast('Payment cancelled', 'info');
          }
        }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
      
    } catch (error) {
      console.error('Razorpay payment error:', error);
      showToast('Payment initialization failed. Please try again.', 'error');
    }
  };

  const handleQRPayment = async () => {
    try {
      const qrData = {
        amount: total,
        orderId: `ORDER_${Date.now()}`,
        timestamp: new Date().toISOString(),
        upiId: 'shopapp@razorpay',
        merchant: 'ShopApp Store'
      };
      
      setQrCodeData(qrData);
      setShowQRCode(true);
      showToast('Scan the QR code to complete payment', 'info');

    } catch (error) {
      console.error('QR payment error:', error);
      showToast('QR payment initialization failed.', 'error');
    }
  };

  const handleQRPaymentSuccess = async () => {
    try {
      const orderData = {
        total: total.toFixed(2),
        shippingAddress: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}`,
        paymentMethod: 'qr',
        paymentId: `qr_pay_${Date.now()}`,
        orderId: qrCodeData.orderId,
        transactionId: `QR_${Date.now()}`,
        customerInfo: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone
        },
        status: 'success'
      };
      
      setShowQRCode(false);
      onCheckout(orderData);
      showToast('QR Payment successful! Order confirmed.', 'success');
      
    } catch (error) {
      console.error('QR payment verification error:', error);
      showToast('Payment verification failed. Please contact support.', 'error');
    }
  };

  // UPI Apps Configuration
  const upiApps = [
    { 
      id: 'phonepe', 
      name: 'PhonePe', 
      icon: '📱', 
      color: '#5F259F', 
      handler: handlePhonePePayment,
      description: 'Fast and secure UPI payments'
    },
    { 
      id: 'googlepay', 
      name: 'Google Pay', 
      icon: '🇬', 
      color: '#4285F4', 
      handler: handleGooglePayPayment,
      description: 'Google\'s payment solution'
    },
    { 
      id: 'paytm', 
      name: 'Paytm', 
      icon: '💰', 
      color: '#002E6E', 
      handler: handlePaytmPayment,
      description: 'India\'s leading payments app'
    },
    { 
      id: 'bhim', 
      name: 'BHIM UPI', 
      icon: '🏦', 
      color: '#3B82F6', 
      handler: handleBHIMUPIPayment,
      description: 'Government backed UPI app'
    }
  ];

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <h1>Checkout</h1>
        <p>Complete your purchase</p>
      </div>

      <div className="checkout-content">
        <div className="checkout-form-section">
          <form onSubmit={handleSubmit} className="checkout-form">
            {/* Shipping Information Section - Keep your existing form */}
            <div className="form-section">
              <h2>Shipping Information</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-group full-width">
                  <label>Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="Street address"
                  />
                </div>
                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>State *</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>PIN Code *</label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Section */}
            <div className="form-section">
              <h2>Payment Method</h2>
              <div className="payment-methods">
                {/* Credit/Debit Cards */}
                <label className="payment-method">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="razorpay"
                    checked={formData.paymentMethod === 'razorpay'}
                    onChange={handleChange}
                  />
                  <div className="payment-method-content">
                    <div className="payment-icon">💳</div>
                    <div>
                      <h4>Credit/Debit Card</h4>
                      <p>Pay securely with Razorpay</p>
                    </div>
                  </div>
                </label>

                {/* UPI Payments */}
                <label className="payment-method">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={formData.paymentMethod === 'upi'}
                    onChange={handleChange}
                  />
                  <div className="payment-method-content">
                    <div className="payment-icon">📱</div>
                    <div>
                      <h4>UPI Payments</h4>
                      <p>Pay using UPI apps</p>
                    </div>
                  </div>
                </label>

                {/* QR Code Payment */}
                <label className="payment-method">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="qr"
                    checked={formData.paymentMethod === 'qr'}
                    onChange={handleChange}
                  />
                  <div className="payment-method-content">
                    <div className="payment-icon">📷</div>
                    <div>
                      <h4>QR Code</h4>
                      <p>Scan QR code to pay</p>
                    </div>
                  </div>
                </label>

                {/* Cash on Delivery */}
                <label className="payment-method">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleChange}
                  />
                  <div className="payment-method-content">
                    <div className="payment-icon">💰</div>
                    <div>
                      <h4>Cash on Delivery</h4>
                      <p>Pay when you receive the order</p>
                    </div>
                  </div>
                </label>
              </div>

              {/* UPI Apps Modal */}
              {showUPIApps && (
                <div className="upi-apps-modal">
                  <div className="upi-apps-content">
                    <div className="modal-header">
                      <h3>Choose UPI App</h3>
                      <button 
                        onClick={() => setShowUPIApps(false)}
                        className="close-btn"
                        disabled={loading}
                      >
                        ×
                      </button>
                    </div>
                    
                    <div className="upi-apps-grid-modal">
                      {upiApps.map(app => (
                        <div 
                          key={app.id} 
                          className="upi-app-modal"
                          onClick={app.handler}
                        >
                          <div className="upi-app-content-modal">
                            <div 
                              className="upi-app-icon-modal"
                              style={{ backgroundColor: app.color }}
                            >
                              {app.icon}
                            </div>
                            <div className="upi-app-info">
                              <h4>{app.name}</h4>
                              <p>{app.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="modal-footer">
                      <p className="amount-display">Amount: ₹{total.toFixed(2)}</p>
                      <button 
                        onClick={() => setShowUPIApps(false)}
                        className="btn-secondary"
                        disabled={loading}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* QR Code Modal - Keep your existing QR code modal */}
              {showQRCode && qrCodeData && (
                <div className="qr-code-modal">
                  <div className="qr-code-content">
                    <div className="qr-header">
                      <h3>Scan QR Code to Pay</h3>
                      <button 
                        onClick={() => setShowQRCode(false)}
                        className="close-btn"
                      >
                        ×
                      </button>
                    </div>
                    
                    <div className="qr-code-display">
                      <div className="qr-placeholder">
                        <div className="qr-icon">📷</div>
                        <div className="qr-amount">₹{qrCodeData.amount.toFixed(2)}</div>
                        <div className="qr-merchant">{qrCodeData.merchant}</div>
                        <div className="qr-upi-id">UPI ID: {qrCodeData.upiId}</div>
                        <div className="qr-apps">
                          {upiApps.map(app => (
                            <div key={app.id} className="qr-app">{app.name}</div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="qr-instructions">
                      <h4>How to pay:</h4>
                      <ol>
                        <li>Open your UPI app (PhonePe, Google Pay, Paytm, BHIM)</li>
                        <li>Tap on 'Scan QR Code'</li>
                        <li>Point your camera at this QR code</li>
                        <li>Confirm the payment amount: ₹{qrCodeData.amount.toFixed(2)}</li>
                        <li>Enter your UPI PIN to complete</li>
                      </ol>
                    </div>

                    <div className="qr-actions">
                      <button 
                        onClick={handleQRPaymentSuccess}
                        className="btn-primary"
                      >
                        I've Completed Payment
                      </button>
                      <button 
                        onClick={() => setShowQRCode(false)}
                        className="btn-secondary"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button 
              type="submit" 
              className={`checkout-btn ${loading ? 'loading' : ''}`}
              disabled={loading}
            >
              {loading ? 'Processing...' : `Pay ₹${total.toFixed(2)}`}
            </button>
          </form>
        </div>

        {/* Order Summary Section - Keep your existing order summary */}
        <div className="order-summary-section">
          <div className="order-summary">
            <h2>Order Summary</h2>
            <div className="order-items">
              {cart.map(item => (
                <div key={item.id} className="order-item">
                  <img src={item.image} alt={item.name} />
                  <div className="item-details">
                    <h4>{item.name}</h4>
                    <p>Qty: {item.quantity}</p>
                  </div>
                  <div className="item-price">₹{(item.price * item.quantity).toFixed(2)}</div>
                </div>
              ))}
            </div>

            <div className="price-breakdown">
              <div className="price-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="price-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `₹${shipping.toFixed(2)}`}</span>
              </div>
              <div className="price-row">
                <span>Tax (18%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="price-row total">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            <div className="payment-methods-info">
              <h3>Accepted Payment Methods</h3>
              <div className="accepted-methods">
                <div className="method-item">💳 Cards</div>
                <div className="method-item">📱 UPI</div>
                <div className="method-item">📷 QR Code</div>
                <div className="method-item">💰 COD</div>
              </div>
              <div className="security-badge">
                🔒 Secure Payment • SSL Encrypted
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;