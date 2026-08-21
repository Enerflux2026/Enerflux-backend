import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Globe, TrendingUp, TrendingDown, DollarSign, Check } from 'lucide-react';
import './EnergyMarkets.css';

const marketData = [
  { time: '08:00', price: 42.5 },
  { time: '10:00', price: 45.2 },
  { time: '12:00', price: 48.9 },
  { time: '14:00', price: 55.4 },
  { time: '16:00', price: 62.1 },
  { time: '18:00', price: 58.7 },
  { time: '20:00', price: 49.3 },
];

const initialGrids = [
  { name: 'PJM Interconnection', price: '$45.20/MWh', change: '+2.4%', up: true },
  { name: 'CAISO (California)', price: '$62.10/MWh', change: '+5.1%', up: true },
  { name: 'ERCOT (Texas)', price: '$38.90/MWh', change: '-1.2%', up: false },
  { name: 'NYISO (New York)', price: '$51.30/MWh', change: '+0.8%', up: true },
];

const EnergyMarkets = () => {
  const [tradedGrids, setTradedGrids] = useState({});

  const handleTrade = (gridName) => {
    setTradedGrids(prev => ({ ...prev, [gridName]: 'loading' }));
    setTimeout(() => {
      setTradedGrids(prev => ({ ...prev, [gridName]: 'success' }));
      setTimeout(() => {
        setTradedGrids(prev => {
          const newState = { ...prev };
          delete newState[gridName];
          return newState;
        });
      }, 2000);
    }, 800);
  };

  return (
    <div className="markets-container">
      <div className="markets-header">
        <h1 className="markets-title text-gradient">Energy Markets</h1>
        <p className="markets-subtitle">Real-time grid pricing and trading analytics</p>
      </div>

      <div className="markets-top-row">
        <div className="market-chart-card glass-card">
          <div className="chart-header">
            <h3>Average Market Price (24h)</h3>
            <div className="live-indicator">
              <span className="live-dot"></span> LIVE
            </div>
          </div>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <LineChart data={marketData} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="time" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="price" stroke="var(--accent-primary)" strokeWidth={3} dot={{ fill: 'var(--accent-primary)', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="market-summary-cards">
          <div className="market-card glass-card">
            <DollarSign className="market-icon" />
            <div className="market-info">
              <span className="market-label">Global Average Index</span>
              <span className="market-value">$48.75</span>
            </div>
          </div>
          <div className="market-card glass-card">
            <Globe className="market-icon" style={{ color: 'var(--accent-secondary)' }} />
            <div className="market-info">
              <span className="market-label">Active Nodes</span>
              <span className="market-value">1,204</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid-pricing-section glass-card">
        <h3>Regional Grid Pricing</h3>
        <div className="grid-table">
          {initialGrids.map((grid, index) => (
            <div key={index} className="grid-row">
              <span className="grid-name">{grid.name}</span>
              <span className="grid-price">{grid.price}</span>
              <span className={`grid-change ${grid.up ? 'trend-up' : 'trend-down'}`}>
                {grid.up ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                {grid.change}
              </span>
              <button 
                className={`trade-btn ${tradedGrids[grid.name] === 'success' ? 'success' : ''}`}
                onClick={() => handleTrade(grid.name)}
                disabled={tradedGrids[grid.name]}
              >
                {tradedGrids[grid.name] === 'loading' ? 'Processing...' : 
                 tradedGrids[grid.name] === 'success' ? <><Check size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }}/> Executed</> : 
                 'Trade'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EnergyMarkets;
