import React from 'react';
import { 
  Activity, Zap, TrendingUp, Radio, DollarSign, AlertTriangle, 
  ChevronRight, ChevronLeft, Calendar as CalendarIcon 
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { dashboardStats, energyConsumptionData, scheduleData } from '../utils/mockData';
import './Dashboard.css';

const IconMap = {
  'zap': Zap,
  'activity': Activity,
  'trending-up': TrendingUp,
  'radio': Radio,
  'dollar-sign': DollarSign,
  'alert-triangle': AlertTriangle
};

const Dashboard = () => {
  return (
    <div className="dashboard-grid">
      
      {/* Widget A: System Status */}
      <div className="glass-card top-left-widget">
        <div className="facility-status">Active Facility</div>
        <div className="facility-name">Nexus Alpha Plant</div>
        
        <img 
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=300&h=300" 
          alt="Facility" 
          className="facility-image" 
        />
        
        <h3 style={{ marginBottom: '1rem' }}>Sector 7G Core</h3>
        
        <div className="ai-status-indicator">
          <div className="ai-status-dot"></div>
          AI Optimization Engine: Online
        </div>
        
      </div>

      {/* Widget B: Metrics Grid */}
      <div className="metrics-grid">
        {dashboardStats.map((stat, index) => {
          const Icon = IconMap[stat.icon];
          return (
            <div key={index} className="glass-card metric-card">
              <div className="metric-header">
                <span className="metric-title">{stat.title}</span>
                <div className="metric-icon-wrapper">
                  <Icon size={20} color={stat.color} />
                </div>
              </div>
              <div className="metric-value">{stat.value}</div>
              <div className={`metric-change trend-${stat.trend}`}>
                <Activity size={14} />
                {stat.change}
              </div>
            </div>
          );
        })}
      </div>

      {/* Widget C: Energy Operations Chart */}
      <div className="glass-card chart-widget">
        <div className="chart-header">
          <div className="chart-title">Energy Consumption vs. Forecast</div>
          <div className="chart-legend">
            <div className="legend-item">
              <div className="legend-dot" style={{ background: 'var(--accent-primary)' }}></div>
              Actual Usage (kWh)
            </div>
            <div className="legend-item">
              <div className="legend-dot" style={{ background: 'var(--accent-secondary)' }}></div>
              AI Forecast (kWh)
            </div>
          </div>
        </div>
        
        <div style={{ height: '300px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={energyConsumptionData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="time" stroke="var(--text-muted)" tick={{fill: 'var(--text-muted)'}} />
              <YAxis stroke="var(--text-muted)" tick={{fill: 'var(--text-muted)'}} />
              <Tooltip 
                contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                itemStyle={{ color: '#fff' }}
              />
              <Line type="monotone" dataKey="actual" stroke="var(--accent-primary)" strokeWidth={3} dot={{r: 4, fill: 'var(--bg-dark)'}} activeDot={{r: 6}} />
              <Line type="monotone" dataKey="forecast" stroke="var(--accent-secondary)" strokeWidth={3} strokeDasharray="5 5" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Widget D: Demand Forecasting Schedule */}
      <div className="glass-card schedule-widget">
        <div className="schedule-header">
          <div className="schedule-title">Optimization Operations</div>
          <div style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', fontWeight: 500 }}>
            <CalendarIcon size={16} />
            August 2026
          </div>
        </div>
        
        <div className="schedule-list">
          {scheduleData.map((item) => (
            <div key={item.id} className="schedule-item">
              <div className="schedule-time">{item.time}</div>
              <div className="schedule-info">
                <div className="schedule-info-title">{item.title}</div>
                <div className="schedule-info-type">{item.type}</div>
              </div>
              <div className="schedule-status" style={{
                background: item.status === 'Completed' ? 'var(--accent-primary-dim)' : item.status === 'Active' ? 'var(--accent-secondary-dim)' : 'rgba(255,255,255,0.05)',
                color: item.status === 'Completed' ? 'var(--accent-primary)' : item.status === 'Active' ? 'var(--accent-secondary)' : 'var(--text-muted)'
              }}>
                {item.status}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
