import React, { useState } from 'react';
import { Settings, Zap, CheckCircle, AlertTriangle, Play, Pause, Loader2, X, Save } from 'lucide-react';
import './Optimization.css';

const initialNodes = [
  {
    id: 'OPT-01',
    name: 'Main HVAC Unit A',
    status: 'active',
    efficiency: 92,
    gain: '+14%',
    lastUpdate: '2 mins ago',
    type: 'Cooling'
  },
  {
    id: 'OPT-02',
    name: 'Industrial Motors (East Wing)',
    status: 'active',
    efficiency: 88,
    gain: '+8%',
    lastUpdate: '5 mins ago',
    type: 'Heavy Machinery'
  },
  {
    id: 'OPT-03',
    name: 'Lighting Grid (Zone C)',
    status: 'paused',
    efficiency: 75,
    gain: '+2%',
    lastUpdate: '1 hr ago',
    type: 'Lighting'
  },
  {
    id: 'OPT-04',
    name: 'Server Room Cooling',
    status: 'active',
    efficiency: 96,
    gain: '+22%',
    lastUpdate: 'Just now',
    type: 'Cooling'
  },
  {
    id: 'OPT-05',
    name: 'Backup Generators',
    status: 'warning',
    efficiency: 60,
    gain: '-5%',
    lastUpdate: '10 mins ago',
    type: 'Power Supply'
  }
];

const Optimization = () => {
  const [nodes, setNodes] = useState(initialNodes);
  const [activeSettingsNode, setActiveSettingsNode] = useState(null);
  const [savingSettings, setSavingSettings] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleSaveSettings = () => {
    setSavingSettings(true);
    setTimeout(() => {
      setNodes(nodes.map(node => 
        node.id === activeSettingsNode.id ? { ...node, efficiency: activeSettingsNode.efficiency } : node
      ));
      setSavingSettings(false);
      setActiveSettingsNode(null);
      setToastMessage('Settings updated successfully!');
      setTimeout(() => setToastMessage(''), 3000);
    }, 1000);
  };

  const toggleNodeStatus = (id) => {
    setNodes(nodes.map(node => {
      if (node.id === id) {
        if (node.status === 'warning') return node; // Can't play/pause a warning state directly
        return {
          ...node,
          status: node.status === 'active' ? 'paused' : 'active',
          lastUpdate: 'Just now'
        };
      }
      return node;
    }));
  };

  return (
    <div className="optimization-container">
      {toastMessage && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          backgroundColor: '#4ade80', // success color
          color: '#1a1a1a', // dark text for contrast
          padding: '12px 24px',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontWeight: '500'
        }}>
          <CheckCircle size={18} />
          {toastMessage}
        </div>
      )}

      <div className="optimization-header">
        <div>
          <h1 className="optimization-title text-gradient">AI Optimization Engine</h1>
          <p className="optimization-subtitle">Real-time control and monitoring of energy nodes</p>
        </div>
      </div>

      <div className="nodes-grid">
        {nodes.map((node) => (
          <div key={node.id} className="node-card glass-card">
            <div className="node-header">
              <div>
                <span className="node-id">{node.id}</span>
                <h3 className="node-name">{node.name}</h3>
              </div>
              <div className={`status-badge status-${node.status}`}>
                {node.status === 'active' && <CheckCircle size={14} />}
                {node.status === 'paused' && <Pause size={14} />}
                {node.status === 'warning' && <AlertTriangle size={14} />}
                <span>{node.status.toUpperCase()}</span>
              </div>
            </div>

            <div className="node-details">
              <div className="detail-item">
                <span className="detail-label">Type</span>
                <span className="detail-value">{node.type}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Efficiency</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div className="progress-bar-bg">
                    <div 
                      className="progress-bar-fill" 
                      style={{ 
                        width: `${node.efficiency}%`, 
                        backgroundColor: node.efficiency > 80 ? 'var(--accent-primary)' : node.efficiency > 60 ? '#f59e0b' : 'var(--accent-secondary)',
                        transition: 'width 1s ease-in-out'
                      }} 
                    />
                  </div>
                  <span className="detail-value">{node.efficiency}%</span>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-label">AI Gain</span>
                <span className={`detail-value ${node.gain.startsWith('+') ? 'text-success' : 'text-danger'}`}>
                  {node.gain}
                </span>
              </div>
            </div>

            <div className="node-footer">
              <span className="last-update">Updated: {node.lastUpdate}</span>
              <div className="node-actions">
                <button 
                  className="icon-btn"
                  onClick={() => setActiveSettingsNode(node)}
                >
                  <Settings size={18} />
                </button>
                <button 
                  className="icon-btn" 
                  onClick={() => toggleNodeStatus(node.id)}
                  disabled={node.status === 'warning'}
                  style={{ opacity: node.status === 'warning' ? 0.5 : 1, cursor: node.status === 'warning' ? 'not-allowed' : 'pointer' }}
                >
                  {node.status === 'active' ? <Pause size={18} /> : <Play size={18} />}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {activeSettingsNode && (
        <div className="optimization-modal-overlay" onClick={() => setActiveSettingsNode(null)}>
          <div className="optimization-modal" onClick={e => e.stopPropagation()}>
            <div className="optimization-modal-header">
              <div>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}>Node Settings</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--accent-primary)', marginTop: '4px' }}>
                  {activeSettingsNode.id} - {activeSettingsNode.name}
                </p>
              </div>
              <button className="icon-btn" onClick={() => setActiveSettingsNode(null)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="optimization-modal-content">
              <div className="opt-form-group">
                <label>Operation Mode</label>
                <select defaultValue="auto">
                  <option value="auto">AI Auto-Optimize (Recommended)</option>
                  <option value="manual">Manual Override</option>
                  <option value="eco">Max Power Savings</option>
                  <option value="perf">Maximum Performance</option>
                </select>
              </div>
              
              <div className="opt-form-group">
                <label>Target Efficiency (%)</label>
                <input 
                  type="number" 
                  value={activeSettingsNode.efficiency} 
                  onChange={(e) => setActiveSettingsNode({...activeSettingsNode, efficiency: parseInt(e.target.value) || 0})}
                  min="0" 
                  max="100" 
                />
              </div>

              <div className="opt-form-group">
                <label>Notification Threshold</label>
                <select defaultValue="warning">
                  <option value="all">All Events</option>
                  <option value="warning">Warnings & Critical Only</option>
                  <option value="critical">Critical Only</option>
                  <option value="none">Muted</option>
                </select>
              </div>
            </div>
            
            <div className="optimization-modal-footer">
              <button 
                className="alert-action-btn secondary" 
                onClick={() => setActiveSettingsNode(null)}
                style={{ background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-primary)', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button 
                className="primary-action-btn"
                onClick={handleSaveSettings}
                disabled={savingSettings}
                style={{ padding: '10px 20px', margin: 0, width: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                {savingSettings ? <><Loader2 size={16} className="spin" /> Saving...</> : <><Save size={16} /> Save Changes</>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Optimization;
