export const dashboardStats = [
  {
    title: "Energy Consumption",
    value: "42,850 kWh",
    change: "-12% from last week",
    trend: "down",
    icon: "zap",
    color: "var(--accent-primary)"
  },
  {
    title: "Efficiency Score",
    value: "94.2%",
    change: "+2.4% optimization",
    trend: "up",
    icon: "activity",
    color: "var(--accent-secondary)"
  },
  {
    title: "Demand Forecast",
    value: "54,200 kWh",
    change: "Peak expected at 14:00",
    trend: "neutral",
    icon: "trending-up",
    color: "var(--accent-tertiary)"
  },
  {
    title: "Active Sensors",
    value: "1,248",
    change: "All systems operational",
    trend: "neutral",
    icon: "radio",
    color: "var(--accent-primary)"
  },
  {
    title: "Cost Savings",
    value: "$12,450",
    change: "This month (AI optimized)",
    trend: "up",
    icon: "dollar-sign",
    color: "var(--accent-primary)"
  },
  {
    title: "Active Alerts",
    value: "2",
    change: "Minor anomalies detected",
    trend: "down",
    icon: "alert-triangle",
    color: "var(--accent-tertiary)"
  }
];

export const energyConsumptionData = [
  { time: "00:00", actual: 1200, forecast: 1300 },
  { time: "02:00", actual: 1100, forecast: 1150 },
  { time: "04:00", actual: 950, forecast: 900 },
  { time: "06:00", actual: 1800, forecast: 1900 },
  { time: "08:00", actual: 3200, forecast: 3400 },
  { time: "10:00", actual: 4100, forecast: 4200 },
  { time: "12:00", actual: 4500, forecast: 4400 },
  { time: "14:00", actual: 4800, forecast: 4900 },
  { time: "16:00", actual: 4300, forecast: 4500 },
  { time: "18:00", actual: 3500, forecast: 3600 },
  { time: "20:00", actual: 2800, forecast: 2900 },
  { time: "22:00", actual: 1900, forecast: 1800 }
];

export const scheduleData = [
  {
    id: 1,
    time: "08:00 AM",
    title: "Peak Demand Analysis",
    type: "AI Optimization",
    status: "Completed"
  },
  {
    id: 2,
    time: "11:30 AM",
    title: "Cooling System Adjustment",
    type: "Infrastructure",
    status: "Active"
  },
  {
    id: 3,
    time: "02:00 PM",
    title: "Grid Load Balancing",
    type: "Energy Operations",
    status: "Upcoming"
  },
  {
    id: 4,
    time: "05:45 PM",
    title: "Daily Efficiency Report",
    type: "Analytics",
    status: "Scheduled"
  }
];
