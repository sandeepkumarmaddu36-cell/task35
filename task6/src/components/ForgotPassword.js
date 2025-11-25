import React, { useState } from 'react';
import './Auth.css';

const ForgotPassword = ({ onSwitchToLogin, showToast }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setError('Email is required');
      return;
    }
    
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Email is invalid');
      return;
    }
    
    setIsLoading(true);
    try {
      // Simulate API call to send reset link
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setEmailSent(true);
      showToast('Password reset link has been sent to your email!', 'success');
    } catch (error) {
      setError('Failed to send reset link. Please try again.');
      showToast('Failed to send reset link. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <div className="auth-header">
          <h1>ShopApp</h1>
          <h2>Reset Your Password</h2>
          <p>Enter your email address and we'll send you a link to reset your password.</p>
        </div>
        
        {!emailSent ? (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                className={error ? 'error' : ''}
                placeholder="Enter your email"
              />
              {error && <span className="error-message">{error}</span>}
            </div>
            
            <button 
              type="submit" 
              className={`auth-btn ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>
        ) : (
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h3>Check Your Email</h3>
            <p>We've sent a password reset link to:</p>
            <p className="email-sent">{email}</p>
            <p>Please check your inbox and follow the instructions to reset your password.</p>
          </div>
        )}
        
        <div className="auth-switch-section">
          <button 
            type="button" 
            className="auth-switch-btn back-to-login"
            onClick={onSwitchToLogin}
          >
            ← Back to Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;