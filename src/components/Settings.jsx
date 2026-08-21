import React, { useState } from 'react';
import { User, Bell, Shield, Sliders, Save, Check } from 'lucide-react';
import './Settings.css';

const Settings = ({ userData, onUpdateUser }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [imageError, setImageError] = useState(false);

  const defaultName = userData?.name || 'Dr. Alex Davis';
  const defaultEmail = userData?.email || 'alex.davis@enerflux.ai';

  const [name, setName] = useState(defaultName);
  const [email, setEmail] = useState(defaultEmail);

  // Update local state if userData changes from outside
  React.useEffect(() => {
    if (userData) {
      setName(userData.name || 'Dr. Alex Davis');
      setEmail(userData.email || 'alex.davis@enerflux.ai');
    }
  }, [userData]);

  const handleSave = () => {
    setIsSaving('loading');
    setTimeout(() => {
      if (onUpdateUser && activeTab === 'profile') {
        onUpdateUser({ name, email });
      }
      setIsSaving('success');
      setTimeout(() => setIsSaving(false), 2000);
    }, 1000);
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1 className="settings-title text-gradient">Settings & Configuration</h1>
        <p className="settings-subtitle">Manage your account and system preferences</p>
      </div>

      <div className="settings-content glass-card">
        <div className="settings-sidebar">
          <button 
            className={`settings-tab ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <User size={18} /> Profile
          </button>
          <button 
            className={`settings-tab ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            <Bell size={18} /> Notifications
          </button>
          <button 
            className={`settings-tab ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            <Shield size={18} /> Security
          </button>
          <button 
            className={`settings-tab ${activeTab === 'system' ? 'active' : ''}`}
            onClick={() => setActiveTab('system')}
          >
            <Sliders size={18} /> System
          </button>
        </div>

        <div className="settings-panel">
          {activeTab === 'profile' && (
            <div className="settings-section fade-in">
              <h3>Profile Information</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                {userData?.photoURL && !imageError ? (
                  <img 
                    src={userData.photoURL} 
                    alt={name} 
                    style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--border-color)' }} 
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-secondary), var(--accent-primary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', color: 'white', border: '2px solid var(--border-color)' }}>
                    {name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <h4 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--text-primary)' }}>{name}</h4>
                  <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Administrator</p>
                </div>
              </div>
              <div className="form-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  className="settings-input" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  className="settings-input" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Role</label>
                <input type="text" className="settings-input" defaultValue="Administrator" disabled />
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="settings-section fade-in">
              <h3>Notification Preferences</h3>
              <div className="toggle-group">
                <div className="toggle-info">
                  <h4>Critical Alerts</h4>
                  <p>Receive immediate push notifications for critical system failures.</p>
                </div>
                <label className="switch">
                  <input type="checkbox" defaultChecked />
                  <span className="slider round"></span>
                </label>
              </div>
              <div className="toggle-group">
                <div className="toggle-info">
                  <h4>Daily Summary</h4>
                  <p>Receive a daily email with energy consumption statistics.</p>
                </div>
                <label className="switch">
                  <input type="checkbox" defaultChecked />
                  <span className="slider round"></span>
                </label>
              </div>
              <div className="toggle-group">
                <div className="toggle-info">
                  <h4>AI Optimization Logs</h4>
                  <p>Notify when the AI engine makes an autonomous adjustment.</p>
                </div>
                <label className="switch">
                  <input type="checkbox" />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="settings-section fade-in">
              <h3>Security Settings</h3>
              <div className="form-group">
                <label>Current Password</label>
                <input type="password" className="settings-input" placeholder="Enter current password" />
              </div>
              <div className="form-group">
                <label>New Password</label>
                <input type="password" className="settings-input" placeholder="Enter new password" />
              </div>
              <button className="secondary-action-btn" style={{ marginTop: '1rem' }}>Enable Two-Factor Auth</button>
            </div>
          )}

          {activeTab === 'system' && (
            <div className="settings-section fade-in">
              <h3>System Configuration</h3>
              <div className="form-group">
                <label>Default AI Operation Mode</label>
                <select className="settings-select">
                  <option>Balanced (Cost vs Efficiency)</option>
                  <option>Maximum Savings (Aggressive)</option>
                  <option>Maximum Performance</option>
                  <option>Manual Override Only</option>
                </select>
              </div>
              <div className="form-group">
                <label>Data Retention Period</label>
                <select className="settings-select">
                  <option>30 Days</option>
                  <option>90 Days</option>
                  <option>1 Year</option>
                  <option>Indefinite</option>
                </select>
              </div>
            </div>
          )}

          <div className="settings-footer">
            <button 
              className={`primary-action-btn ${isSaving === 'success' ? 'success' : ''}`}
              style={{ width: 'auto', padding: '10px 24px', display: 'flex', alignItems: 'center', gap: '8px' }}
              onClick={handleSave}
              disabled={isSaving}
            >
              {isSaving === 'loading' ? 'Saving...' : 
               isSaving === 'success' ? <><Check size={18} /> Saved!</> :
               <><Save size={18} /> Save Changes</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
