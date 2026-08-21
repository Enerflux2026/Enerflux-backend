import React, { useState } from 'react';
import { Calendar, User, Clock, CheckCircle2, Circle } from 'lucide-react';
import './Operations.css';

const tasks = [
  { id: 1, title: 'Calibrate HVAC Sensors (Zone A)', assignee: 'Sarah Jenkins', time: '10:00 AM', status: 'completed' },
  { id: 2, title: 'Inspect Solar Inverter #4', assignee: 'Mike Ross', time: '1:30 PM', status: 'pending' },
  { id: 3, title: 'Deploy AI Optimization Patch', assignee: 'Auto-System', time: '3:00 PM', status: 'pending' },
  { id: 4, title: 'Battery Cell #2 Diagnostics', assignee: 'David Chen', time: 'Tomorrow', status: 'pending' },
];

const initialIncidents = [
  { id: 'INC-902', title: 'Cooling tower efficiency drop', severity: 'medium', time: '2 hours ago' },
  { id: 'INC-901', title: 'Network latency in Substation B', severity: 'low', time: '5 hours ago' },
];

const Operations = () => {
  const [incidents, setIncidents] = useState(initialIncidents);

  const resolveIncident = (id) => {
    setIncidents(incidents.filter(inc => inc.id !== id));
  };

  const reportNew = () => {
    const newInc = {
      id: `INC-${Math.floor(Math.random() * 900) + 100}`,
      title: 'Manual Override Engaged',
      severity: 'high',
      time: 'Just now'
    };
    setIncidents([newInc, ...incidents]);
  };

  return (
    <div className="ops-container">
      <div className="ops-header">
        <h1 className="ops-title text-gradient">Operations & Maintenance</h1>
        <p className="ops-subtitle">Manage daily workflows and active incidents</p>
      </div>

      <div className="ops-grid">
        <div className="ops-card glass-card">
          <div className="ops-card-header">
            <h3>Today's Schedule</h3>
            <button className="text-btn">View All</button>
          </div>
          <div className="task-list">
            {tasks.map((task) => (
              <div key={task.id} className={`task-item ${task.status === 'completed' ? 'completed' : ''}`}>
                <div className="task-icon">
                  {task.status === 'completed' ? <CheckCircle2 color="var(--accent-primary)" /> : <Circle color="var(--text-muted)" />}
                </div>
                <div className="task-content">
                  <h4 className="task-title">{task.title}</h4>
                  <div className="task-meta">
                    <span className="task-meta-item"><User size={14} /> {task.assignee}</span>
                    <span className="task-meta-item"><Clock size={14} /> {task.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="ops-card glass-card">
          <div className="ops-card-header">
            <h3>Active Incidents</h3>
            <span className="badge">{incidents.length} Open</span>
          </div>
          <div className="incident-list">
            {incidents.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0' }}>No active incidents!</p>
            ) : (
              incidents.map((inc) => (
                <div key={inc.id} className="incident-item">
                  <div className={`incident-severity severity-${inc.severity}`}></div>
                  <div className="incident-content">
                    <span className="incident-id">{inc.id}</span>
                    <h4 className="incident-title">{inc.title}</h4>
                    <span className="incident-time">{inc.time}</span>
                  </div>
                  <button className="action-btn-small" onClick={() => resolveIncident(inc.id)}>Resolve</button>
                </div>
              ))
            )}
          </div>
          <button 
            className="primary-action-btn" 
            style={{ marginTop: '1.5rem', width: '100%', padding: '12px' }}
            onClick={reportNew}
          >
            Report New Incident
          </button>
        </div>
      </div>
    </div>
  );
};

export default Operations;
