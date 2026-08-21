import React, { useState } from 'react';
import { Search, Bell, ChevronDown, LogOut, Menu } from 'lucide-react';
import './Header.css';

const Header = ({ onLogout, userData, onToggleSidebar }) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Grid Disconnect in Sector 4', time: '10 mins ago', type: 'critical', read: false },
    { id: 2, title: 'HVAC Filter Degradation', time: '1 hour ago', type: 'warning', read: false },
    { id: 3, title: 'System Update Complete', time: '3 hours ago', type: 'info', read: false }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
    setShowNotifMenu(false);
  };

  // Fallback data if userData is missing
  const name = userData?.name || 'EnerFlux User';
  const role = userData ? 'Verified User' : 'Lead Engineer';
  const initial = name.charAt(0).toUpperCase() || 'E';

  return (
    <header className="header">
      <div className="header-left">
        <button className="mobile-menu-btn" onClick={onToggleSidebar}>
          <Menu size={24} color="var(--text-primary)" />
        </button>
      </div>

      <div className="header-actions">

        <div style={{ position: 'relative' }}>
          <button 
            className="action-btn" 
            onClick={() => {
              setShowNotifMenu(!showNotifMenu);
              setShowProfileMenu(false);
            }}
          >
            <Bell size={20} />
            {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
          </button>
          
          {showNotifMenu && (
            <div className="profile-dropdown glass-card notif-dropdown">
              <div className="notif-header">
                <h4>Notifications</h4>
              </div>
              <div className="notif-list">
                {notifications.map(notif => (
                  <div key={notif.id} className="notif-item" style={{ opacity: notif.read ? 0.6 : 1 }}>
                    {!notif.read ? (
                      <div className={`notif-dot ${notif.type}`}></div>
                    ) : (
                      <div style={{ width: '8px', marginRight: '1rem' }}></div> // Spacer for alignment when dot is hidden
                    )}
                    <div>
                      <p className="notif-title" style={{ fontWeight: notif.read ? 'normal' : '600' }}>{notif.title}</p>
                      <p className="notif-time">{notif.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              {unreadCount > 0 ? (
                <button 
                  className="notif-footer-btn"
                  onClick={handleMarkAllAsRead}
                >
                  Mark all as read
                </button>
              ) : (
                <div className="notif-footer-btn" style={{ cursor: 'default', color: 'var(--text-muted)' }}>
                  No new notifications
                </div>
              )}
            </div>
          )}
        </div>

        <div className="user-profile-container" style={{ position: 'relative' }}>
          <div 
            className="user-profile" 
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            {userData?.photoURL && !imageError ? (
              <img 
                src={userData.photoURL} 
                alt={name} 
                className="avatar" 
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="avatar">{initial}</div>
            )}
            <div className="user-info desktop-only">
              <span className="user-name">{name}</span>
              <span className="user-role">{role}</span>
            </div>
            <ChevronDown size={14} color="var(--text-muted)" className="desktop-only" />
          </div>
          
          {showProfileMenu && (
            <div className="profile-dropdown glass-card">
              <div className="mobile-only profile-dropdown-header">
                <span className="user-name" style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600 }}>{name}</span>
                <span className="user-role" style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>{role}</span>
              </div>
              <button className="dropdown-item" onClick={onLogout}>
                <LogOut size={16} />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
