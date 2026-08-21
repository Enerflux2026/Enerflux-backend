import React from 'react';
import { Leaf, TreePine, Wind, Sun, Award, TrendingDown } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import './Sustainability.css';

const energySourceData = [
  { name: 'Solar Array', value: 35, color: '#00ff9d' },
  { name: 'Wind Farms', value: 25, color: '#00f0ff' },
  { name: 'Hydroelectric', value: 15, color: '#a855f7' },
  { name: 'Traditional Grid', value: 25, color: '#ff007f' },
];

const Sustainability = () => {
  return (
    <div className="sustainability-container">
      <div className="sustainability-header">
        <h1 className="sustainability-title text-gradient">Carbon & Sustainability</h1>
        <p className="sustainability-subtitle">Track your environmental impact and renewable energy usage</p>
      </div>

      <div className="sustainability-stats-grid">
        <div className="glass-card sus-stat-card">
          <div className="sus-stat-header">
            <span className="sus-stat-title">CO2 Emissions Avoided</span>
            <div className="sus-stat-icon-wrapper" style={{ color: 'var(--accent-primary)' }}>
              <Leaf size={20} />
            </div>
          </div>
          <div className="sus-stat-value">1,248 tons</div>
          <div className="sus-stat-footer">
            <TrendingDown size={14} /> -12% compared to last month
          </div>
        </div>

        <div className="glass-card sus-stat-card">
          <div className="sus-stat-header">
            <span className="sus-stat-title">Equivalent Trees Planted</span>
            <div className="sus-stat-icon-wrapper" style={{ color: '#00ff9d' }}>
              <TreePine size={20} />
            </div>
          </div>
          <div className="sus-stat-value">58,400</div>
          <div className="sus-stat-footer" style={{ color: '#00ff9d' }}>
            +4,200 this quarter
          </div>
        </div>

        <div className="glass-card sus-stat-card">
          <div className="sus-stat-header">
            <span className="sus-stat-title">Renewable Energy Ratio</span>
            <div className="sus-stat-icon-wrapper" style={{ color: '#f59e0b' }}>
              <Sun size={20} />
            </div>
          </div>
          <div className="sus-stat-value">68.4%</div>
          <div className="sus-stat-footer" style={{ color: '#f59e0b' }}>
            Target: 80% by 2030
          </div>
        </div>

        <div className="glass-card sus-stat-card">
          <div className="sus-stat-header">
            <span className="sus-stat-title">Carbon Credits Earned</span>
            <div className="sus-stat-icon-wrapper" style={{ color: 'var(--accent-secondary)' }}>
              <Award size={20} />
            </div>
          </div>
          <div className="sus-stat-value">3,190</div>
          <div className="sus-stat-footer" style={{ color: 'var(--text-secondary)' }}>
            Available to trade on Energy Markets
          </div>
        </div>
      </div>

      <div className="sustainability-main-grid">
        <div className="glass-card sus-chart-card">
          <div className="sus-chart-header">
            <h3>Energy Source Breakdown</h3>
            <p>Real-time visualization of your power consumption origins.</p>
          </div>
          <div className="sus-chart-body" style={{ background: 'transparent', border: 'none' }}>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={energySourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {energySourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Legend verticalAlign="bottom" height={36} wrapperStyle={{ color: 'var(--text-secondary)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card sus-list-card">
          <h3>Recent Green Initiatives</h3>
          
          <div className="sus-list-item">
            <div className="sus-list-icon">
              <Sun size={18} />
            </div>
            <div className="sus-list-content">
              <h4>Solar Array Beta Activation</h4>
              <p>Successfully routed 15% building load to new solar panels.</p>
            </div>
          </div>

          <div className="sus-list-item">
            <div className="sus-list-icon">
              <Leaf size={18} />
            </div>
            <div className="sus-list-content">
              <h4>HVAC AI Optimization</h4>
              <p>Reduced ambient cooling emissions by 8%.</p>
            </div>
          </div>

          <div className="sus-list-item">
            <div className="sus-list-icon">
              <Wind size={18} />
            </div>
            <div className="sus-list-content">
              <h4>Off-peak Wind Routing</h4>
              <p>Secured 100MWh of wind energy during night operations.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sustainability;
