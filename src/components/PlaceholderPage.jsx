import React from 'react';
import { Activity, BarChart2, Server, TrendingUp, Zap, Settings, HelpCircle, Layers } from 'lucide-react';
import './PlaceholderPage.css';

const IconMap = {
  'Optimization': Activity,
  'Analytics': BarChart2,
  'Infrastructure': Server,
  'Forecasting': TrendingUp,
  'Operations': Zap,
  'Settings': Settings,
  'Support': HelpCircle,
};

const PlaceholderPage = ({ title }) => {
  const Icon = IconMap[title] || Layers;

  return (
    <div className="placeholder-container">
      <div className="placeholder-card glass-card">
        <div className="placeholder-icon-wrapper">
          <Icon size={48} className="placeholder-icon" />
        </div>
        <h1 className="placeholder-title text-gradient">{title}</h1>
        <p className="placeholder-description">
          The {title} module is currently being calibrated by the AI Optimization Engine. 
          Full operational capacity will be available in the next deployment cycle.
        </p>
        
        <div className="placeholder-status">
          <div className="status-dot pulsing"></div>
          Module Status: Standby
        </div>

        <button className="placeholder-btn" onClick={() => alert(`${title} Module pinged!`)}>
          Run Diagnostics
        </button>
      </div>
    </div>
  );
};

export default PlaceholderPage;
