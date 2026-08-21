import React, { useState } from 'react';
import { AlertTriangle, AlertCircle, Info, Check, Clock } from 'lucide-react';
import './Alerts.css';

const initialAlerts = [
  { id: 1, type: 'critical', title: 'Grid Disconnect in Sector 4', desc: 'Unexpected voltage drop detected. Fallback systems engaged.', time: '10 mins ago', active: true },
  { id: 2, type: 'warning', title: 'HVAC Filter Degradation', desc: 'Efficiency dropping in Main Building Zone B. Schedule maintenance.', time: '1 hour ago', active: true },
  { id: 3, type: 'info', title: 'System Update Complete', desc: 'EnerFlux AI Core successfully updated to v2.4.1', time: '3 hours ago', active: false },
  { id: 4, type: 'warning', title: 'High Demand Prediction', desc: 'Expect peak load to exceed 90% capacity between 14:00 - 18:00.', time: '5 hours ago', active: true },
  { id: 5, type: 'critical', title: 'Battery Overheating', desc: 'Cell 4 in Unit Beta reached 45°C. Cooling system activated.', time: '1 day ago', active: false },
];

const Alerts = () => {
  const [alerts, setAlerts] = useState(initialAlerts);

  const acknowledgeAlert = (id) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, active: false } : a));
  };

  return (
    <div className="alerts-container">
      <div className="alerts-header">
        <h1 className="alerts-title text-gradient">System Alerts</h1>
        <p className="alerts-subtitle">Real-time notifications and system warnings</p>
      </div>

      <div className="alerts-feed">
        {alerts.map((alert) => (
          <div key={alert.id} className={`alert-card glass-card alert-${alert.type} ${!alert.active ? 'alert-resolved' : ''}`}>
            <div className="alert-icon-wrapper">
              {alert.type === 'critical' && <AlertTriangle size={24} />}
              {alert.type === 'warning' && <AlertCircle size={24} />}
              {alert.type === 'info' && <Info size={24} />}
            </div>
            
            <div className="alert-content">
              <div className="alert-header-row">
                <h3 className="alert-title">{alert.title}</h3>
                <span className="alert-time"><Clock size={12} /> {alert.time}</span>
              </div>
              <p className="alert-desc">{alert.desc}</p>
              
              {alert.active && (
                <div className="alert-actions">
                  <button className="alert-action-btn primary" onClick={() => acknowledgeAlert(alert.id)}>Acknowledge</button>
                </div>
              )}
            </div>
            
            {!alert.active && (
              <div className="resolved-badge">
                <Check size={16} /> Resolved
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Alerts;
