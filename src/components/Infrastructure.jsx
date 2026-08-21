import React from 'react';
import { Server, Battery, Sun, Cpu, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import './Infrastructure.css';

const infrastructureNodes = [
  { id: 'SRV-01', type: 'Server', name: 'Main Processing Cluster', health: 98, temp: '45°C', status: 'online' },
  { id: 'SRV-02', type: 'Server', name: 'Backup Data Node', health: 100, temp: '42°C', status: 'online' },
  { id: 'BAT-01', type: 'Battery', name: 'Tesla Megapack Alpha', health: 85, charge: '92%', status: 'online' },
  { id: 'BAT-02', type: 'Battery', name: 'Tesla Megapack Beta', health: 60, charge: '15%', status: 'warning' },
  { id: 'SOL-01', type: 'Solar', name: 'Rooftop Array A', health: 95, output: '120kW', status: 'online' },
  { id: 'SOL-02', type: 'Solar', name: 'Rooftop Array B', health: 0, output: '0kW', status: 'offline' },
];

const Infrastructure = () => {
  return (
    <div className="infra-container">
      <div className="infra-header">
        <h1 className="infra-title text-gradient">Infrastructure Health</h1>
        <p className="infra-subtitle">Monitor physical assets and hardware status</p>
      </div>

      <div className="infra-grid">
        {infrastructureNodes.map((node) => (
          <div key={node.id} className="infra-card glass-card">
            <div className="infra-card-header">
              <div className="infra-icon-bg">
                {node.type === 'Server' && <Server size={24} />}
                {node.type === 'Battery' && <Battery size={24} />}
                {node.type === 'Solar' && <Sun size={24} />}
              </div>
              <div className={`infra-status-icon status-${node.status}`}>
                {node.status === 'online' && <CheckCircle size={20} />}
                {node.status === 'warning' && <AlertTriangle size={20} />}
                {node.status === 'offline' && <XCircle size={20} />}
              </div>
            </div>
            
            <div className="infra-details">
              <span className="infra-id">{node.id}</span>
              <h3 className="infra-name">{node.name}</h3>
            </div>

            <div className="infra-metrics">
              <div className="infra-metric">
                <span className="metric-label">Health</span>
                <span className={`metric-value ${node.health < 80 ? (node.health === 0 ? 'text-danger' : 'text-warning') : 'text-success'}`}>
                  {node.health}%
                </span>
              </div>
              <div className="infra-metric">
                <span className="metric-label">{node.type === 'Battery' ? 'Charge' : node.type === 'Solar' ? 'Output' : 'Temp'}</span>
                <span className="metric-value">{node.temp || node.charge || node.output}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Infrastructure;
