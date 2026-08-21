import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { CloudRain, Sun, Wind } from 'lucide-react';
import './Forecasting.css';

const forecastData = [
  { day: 'Mon', demand: 4000, generation: 4400 },
  { day: 'Tue', demand: 3000, generation: 3200 },
  { day: 'Wed', demand: 2000, generation: 2800 },
  { day: 'Thu', demand: 2780, generation: 2900 },
  { day: 'Fri', demand: 1890, generation: 2100 },
  { day: 'Sat', demand: 2390, generation: 2500 },
  { day: 'Sun', demand: 3490, generation: 3800 },
];

const Forecasting = () => {
  return (
    <div className="forecast-container">
      <div className="forecast-header">
        <h1 className="forecast-title text-gradient">Demand Forecasting</h1>
        <p className="forecast-subtitle">AI-powered 7-day prediction models</p>
      </div>

      <div className="forecast-weather-grid">
        <div className="weather-card glass-card">
          <Sun size={32} color="#f59e0b" />
          <div className="weather-info">
            <span className="weather-label">Solar Irradiance Prediction</span>
            <span className="weather-value">High (8.2 kWh/m²)</span>
          </div>
        </div>
        <div className="weather-card glass-card">
          <Wind size={32} color="#00f0ff" />
          <div className="weather-info">
            <span className="weather-label">Wind Speed Average</span>
            <span className="weather-value">Moderate (14 mph)</span>
          </div>
        </div>
        <div className="weather-card glass-card">
          <CloudRain size={32} color="#a855f7" />
          <div className="weather-info">
            <span className="weather-label">Precipitation Impact</span>
            <span className="weather-value">Low (10% chance)</span>
          </div>
        </div>
      </div>

      <div className="forecast-chart-card glass-card">
        <h3 style={{ marginBottom: '1.5rem' }}>Generation vs Demand Forecast (7 Days)</h3>
        <div style={{ width: '100%', height: 400 }}>
          <ResponsiveContainer>
            <AreaChart data={forecastData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorDemand" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent-secondary)" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="var(--accent-secondary)" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorGen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                itemStyle={{ color: 'var(--text-primary)' }}
              />
              <Legend verticalAlign="top" height={36}/>
              <Area type="monotone" dataKey="demand" stroke="var(--accent-secondary)" fillOpacity={1} fill="url(#colorDemand)" name="Predicted Demand (MWh)" />
              <Area type="monotone" dataKey="generation" stroke="var(--accent-primary)" fillOpacity={1} fill="url(#colorGen)" name="Predicted Generation (MWh)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Forecasting;
