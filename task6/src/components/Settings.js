import React, { useState } from 'react';
import './Settings.css';

const Settings = ({ user, onNavigate }) => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    smsNotifications: true,
    newsletter: true,
    language: 'en',
    currency: 'USD',
    theme: 'light'
  });

  const handleToggle = (setting) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const handleSelectChange = (setting, value) => {
    setSettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const handleSave = () => {
    // In a real app, you would save these settings to your backend
    alert('Settings saved successfully!');
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1>Settings</h1>
        <p>Customize your ShopApp experience</p>
      </div>

      <div className="settings-content">
        <div className="settings-sidebar">
          <nav className="settings-nav">
            <button className="settings-nav-item active">🔔 Notifications</button>
            <button className="settings-nav-item">🌐 Language & Region</button>
            <button className="settings-nav-item">🎨 Appearance</button>
            <button className="settings-nav-item">🔒 Privacy & Security</button>
            <button className="settings-nav-item">❓ Help & Support</button>
          </nav>
        </div>

        <div className="settings-main">
          {/* Notifications Settings */}
          <div className="settings-section">
            <h2>Notification Preferences</h2>
            <p className="section-description">Choose how you want to be notified about your orders and promotions.</p>
            
            <div className="settings-list">
              <div className="setting-item">
                <div className="setting-info">
                  <h3>Email Notifications</h3>
                  <p>Receive order updates and promotions via email</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.emailNotifications}
                    onChange={() => handleToggle('emailNotifications')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>Push Notifications</h3>
                  <p>Get instant updates on your device</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.pushNotifications}
                    onChange={() => handleToggle('pushNotifications')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>SMS Notifications</h3>
                  <p>Receive text messages for important updates</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.smsNotifications}
                    onChange={() => handleToggle('smsNotifications')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>Newsletter</h3>
                  <p>Get weekly updates about new products and offers</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.newsletter}
                    onChange={() => handleToggle('newsletter')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </div>

          {/* Language & Region Settings */}
          <div className="settings-section">
            <h2>Language & Region</h2>
            <p className="section-description">Customize your language and regional preferences.</p>
            
            <div className="settings-grid">
              <div className="setting-group">
                <label>Language</label>
                <select
                  value={settings.language}
                  onChange={(e) => handleSelectChange('language', e.target.value)}
                  className="setting-select"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>

              <div className="setting-group">
                <label>Currency</label>
                <select
                  value={settings.currency}
                  onChange={(e) => handleSelectChange('currency', e.target.value)}
                  className="setting-select"
                >
                  <option value="USD">US Dollar ($)</option>
                  <option value="EUR">Euro (€)</option>
                  <option value="GBP">British Pound (£)</option>
                  <option value="INR">Indian Rupee (₹)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Appearance Settings */}
          <div className="settings-section">
            <h2>Appearance</h2>
            <p className="section-description">Choose how ShopApp looks on your device.</p>

            <div className="theme-options">
              <label className="theme-option">
                <input
                  type="radio"
                  name="theme"
                  value="light"
                  checked={settings.theme === 'light'}
                  onChange={(e) => handleSelectChange('theme', e.target.value)}
                />
                <div className="theme-preview light-theme">
                  <div className="theme-dot"></div>
                  <span>Light Mode</span>
                </div>
              </label>

              <label className="theme-option">
                <input
                  type="radio"
                  name="theme"
                  value="dark"
                  checked={settings.theme === 'dark'}
                  onChange={(e) => handleSelectChange('theme', e.target.value)}
                />
                <div className="theme-preview dark-theme">
                  <div className="theme-dot"></div>
                  <span>Dark Mode</span>
                </div>
              </label>

              <label className="theme-option">
                <input
                  type="radio"
                  name="theme"
                  value="auto"
                  checked={settings.theme === 'auto'}
                  onChange={(e) => handleSelectChange('theme', e.target.value)}
                />
                <div className="theme-preview auto-theme">
                  <div className="theme-dot"></div>
                  <span>System Default</span>
                </div>
              </label>
            </div>
          </div>

          {/* Privacy & Security Settings */}
          <div className="settings-section">
            <h2>Privacy & Security</h2>
            <p className="section-description">Manage your privacy settings and account security.</p>

            <div className="settings-list">
              <div className="setting-item">
                <div className="setting-info">
                  <h3>Two-Factor Authentication</h3>
                  <p>Add an extra layer of security to your account</p>
                </div>
                <button className="btn-outline">Enable 2FA</button>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>Change Password</h3>
                  <p>Update your account password regularly</p>
                </div>
                <button className="btn-outline">Change Password</button>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>Data Privacy</h3>
                  <p>Control how your data is used and shared</p>
                </div>
                <button className="btn-outline">Manage Privacy</button>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>Login History</h3>
                  <p>View recent login activity on your account</p>
                </div>
                <button className="btn-outline">View History</button>
              </div>
            </div>
          </div>

          {/* Help & Support Settings */}
          <div className="settings-section">
            <h2>Help & Support</h2>
            <p className="section-description">Get help with your ShopApp experience.</p>

            <div className="help-options">
              <div className="help-item">
                <div className="help-icon">📞</div>
                <div className="help-content">
                  <h3>Contact Support</h3>
                  <p>Get help from our customer support team</p>
                  <button className="btn-outline">Contact Us</button>
                </div>
              </div>

              <div className="help-item">
                <div className="help-icon">📚</div>
                <div className="help-content">
                  <h3>Help Center</h3>
                  <p>Browse our knowledge base and FAQs</p>
                  <button className="btn-outline">Visit Help Center</button>
                </div>
              </div>

              <div className="help-item">
                <div className="help-icon">💬</div>
                <div className="help-content">
                  <h3>Live Chat</h3>
                  <p>Chat with our support team in real-time</p>
                  <button className="btn-outline">Start Chat</button>
                </div>
              </div>

              <div className="help-item">
                <div className="help-icon">📱</div>
                <div className="help-content">
                  <h3>App Feedback</h3>
                  <p>Share your feedback to help us improve</p>
                  <button className="btn-outline">Send Feedback</button>
                </div>
              </div>
            </div>
          </div>

          <div className="settings-actions">
            <button onClick={handleSave} className="btn-primary save-btn">
              Save Changes
            </button>
            <button className="btn-secondary">
              Reset to Default
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;