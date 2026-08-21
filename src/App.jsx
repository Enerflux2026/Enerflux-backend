import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import PlaceholderPage from './components/PlaceholderPage';

// New Feature Pages
import Analytics from './components/Analytics';
import Optimization from './components/Optimization';
import EnergyMarkets from './components/EnergyMarkets';
import Infrastructure from './components/Infrastructure';
import Forecasting from './components/Forecasting';
import Operations from './components/Operations';
import Reporting from './components/Reporting';
import Alerts from './components/Alerts';
import Settings from './components/Settings';
import Sustainability from './components/Sustainability';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState(null);
  const [activePage, setActivePage] = useState('Dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const scrollRef = React.useRef(null);

  // Check for saved user session on initial load
  // React.useEffect(() => {
  //   const savedUser = sessionStorage.getItem('enerflux_user');
  //   if (savedUser) {
  //     setUserData(JSON.parse(savedUser));
  //     setIsAuthenticated(true);
  //   }
  // }, []);

  // Scroll to top when tab changes
  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [activePage]);

  const handleLogin = (user) => {
    setUserData(user);
    setIsAuthenticated(true);
    sessionStorage.setItem('enerflux_user', JSON.stringify(user));
  };

  const handleUpdateUser = (updatedFields) => {
    const newUser = { ...userData, ...updatedFields };
    setUserData(newUser);
    sessionStorage.setItem('enerflux_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserData(null);
    setActivePage('Dashboard');
    sessionStorage.removeItem('enerflux_user');
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const renderPage = () => {
    switch(activePage) {
      case 'Dashboard': return <Dashboard />;
      case 'Optimization': return <Optimization />;
      case 'Analytics': return <Analytics />;
      case 'Energy Markets': return <EnergyMarkets />;
      case 'Infrastructure': return <Infrastructure />;
      case 'Forecasting': return <Forecasting />;
      case 'Operations': return <Operations />;
      case 'Reporting': return <Reporting />;
      case 'Alerts': return <Alerts />;
      case 'Settings': return <Settings userData={userData} onUpdateUser={handleUpdateUser} />;
      case 'Sustainability': return <Sustainability />;
      default: return <PlaceholderPage title={activePage} />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar 
        activeItem={activePage} 
        onNavigate={(page) => {
          setActivePage(page);
          setIsMobileSidebarOpen(false); // Close sidebar on mobile after navigating
        }} 
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
      />
      
      {/* Overlay for mobile when sidebar is open */}
      {isMobileSidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setIsMobileSidebarOpen(false)} />
      )}

      <div className="main-content">
        <Header 
          onLogout={handleLogout} 
          userData={userData}
          onToggleSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
        />
        <main className="dashboard-scroll-area" ref={scrollRef}>
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default App;
