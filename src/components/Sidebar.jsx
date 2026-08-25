import React from 'react';
import { Activity, Zap, BarChart2, Server, TrendingUp, Settings, Leaf, LayoutDashboard, Globe, FileText, BellRing, X } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ activeItem, onNavigate, isOpen, onClose }) => {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard' },
    { icon: Activity, label: 'Optimization' },
    { icon: BarChart2, label: 'Analytics' },
    { icon: Globe, label: 'Energy Markets' },
    { icon: Server, label: 'Infrastructure' },
    { icon: TrendingUp, label: 'Forecasting' },
    { icon: Zap, label: 'Operations' },
    { icon: Leaf, label: 'Sustainability' },
    { icon: FileText, label: 'Reporting' },
    { icon: BellRing, label: 'Alerts' },
  ];

  const bottomNavItems = [
    { icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-logo">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <a href="https://enerflux.net/">
            <img src="/Enerflux Logo.svg" alt="EnerFlux Logo" style={{ width: '160px', height: 'auto' }} />
          </a>
        </div>
        <button className="mobile-close-btn" onClick={onClose}>
          <X size={24} color="var(--text-primary)" />
        </button>
      </div>
      
      <div className="sidebar-scrollable">
        <nav className="sidebar-nav">
          {navItems.map((item, index) => (
            <div 
              key={index} 
              className={`nav-item ${activeItem === item.label ? 'active' : ''}`}
              onClick={() => onNavigate(item.label)}
            >
              <item.icon className="nav-icon" />
              <span>{item.label}</span>
            </div>
          ))}
        </nav>

        <div className="sidebar-nav" style={{ flex: 0, marginTop: '2rem' }}>
          {bottomNavItems.map((item, index) => (
            <div 
              key={index} 
              className={`nav-item ${activeItem === item.label ? 'active' : ''}`}
              onClick={() => onNavigate(item.label)}
            >
              <item.icon className="nav-icon" />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
