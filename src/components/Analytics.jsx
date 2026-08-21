import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, Activity, Target } from 'lucide-react';
import './Analytics.css';

const monthlyData = [
  { name: 'Jan', consumption: 4000, cost: 2400 },
  { name: 'Feb', consumption: 3000, cost: 1398 },
  { name: 'Mar', consumption: 2000, cost: 9800 },
  { name: 'Apr', consumption: 2780, cost: 3908 },
  { name: 'May', consumption: 1890, cost: 4800 },
  { name: 'Jun', consumption: 2390, cost: 3800 },
  { name: 'Jul', consumption: 3490, cost: 4300 },
];

const peakData = [
  { time: '00:00', load: 30 },
  { time: '04:00', load: 25 },
  { time: '08:00', load: 60 },
  { time: '12:00', load: 95 },
  { time: '16:00', load: 85 },
  { time: '20:00', load: 50 },
  { time: '24:00', load: 35 },
];

const Analytics = () => {
  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <h1 className="analytics-title text-gradient">Data Analytics</h1>
        <p className="analytics-subtitle">Comprehensive energy metrics and forecasting</p>
      </div>

      <div className="analytics-kpi-grid">
        <div className="kpi-card glass-card">
          <div className="kpi-icon-wrapper" style={{ color: 'var(--accent-primary)' }}>
            <TrendingUp size={24} />
          </div>
          <div className="kpi-info">
            <span className="kpi-label">Total Cost Saved (YTD)</span>
            <span className="kpi-value">$124,500</span>
            <span className="kpi-trend trend-up">+14.2% vs last year</span>
          </div>
        </div>
        
        <div className="kpi-card glass-card">
          <div className="kpi-icon-wrapper" style={{ color: 'var(--accent-secondary)' }}>
            <Activity size={24} />
          </div>
          <div className="kpi-info">
            <span className="kpi-label">Average Peak Load</span>
            <span className="kpi-value">84.2 kW</span>
            <span className="kpi-trend trend-down">-5.1% vs last month</span>
          </div>
        </div>

        <div className="kpi-card glass-card">
          <div className="kpi-icon-wrapper" style={{ color: '#a855f7' }}>
            <Target size={24} />
          </div>
          <div className="kpi-info">
            <span className="kpi-label">Carbon Offset</span>
            <span className="kpi-value">1,240 Tons</span>
            <span className="kpi-trend trend-up">+22% vs goal</span>
          </div>
        </div>
      </div>

      <div className="analytics-charts-grid">
        <div className="chart-card glass-card">
          <h3 className="chart-card-title">Monthly Energy Cost vs Consumption</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Bar dataKey="cost" fill="var(--accent-primary)" radius={[4, 4, 0, 0]} name="Cost ($)" />
                <Bar dataKey="consumption" fill="var(--accent-secondary)" radius={[4, 4, 0, 0]} name="Consumption (kWh)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card glass-card">
          <h3 className="chart-card-title">Daily Peak Load Analysis</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <AreaChart data={peakData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-secondary)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--accent-secondary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="time" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
                />
                <Area type="monotone" dataKey="load" stroke="var(--accent-secondary)" fillOpacity={1} fill="url(#colorLoad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
