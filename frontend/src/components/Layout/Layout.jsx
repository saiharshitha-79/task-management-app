import React, { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, CheckSquare, LogOut, Menu, X, Sun, Moon } from 'lucide-react';

const Layout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check initial theme
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
      document.body.setAttribute('data-theme', 'dark');
    }
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.body.setAttribute('data-theme', 'dark');
    } else {
      document.body.removeAttribute('data-theme');
    }
  };

  const NavItem = ({ to, icon: Icon, label }) => {
    const isActive = location.pathname === to;
    return (
      <Link 
        to={to} 
        onClick={() => setSidebarOpen(false)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '0.75rem 1rem',
          borderRadius: 'var(--radius-md)',
          color: isActive ? 'white' : 'var(--text-secondary)',
          backgroundColor: isActive ? 'var(--accent-primary)' : 'transparent',
          marginBottom: '0.5rem',
          transition: 'all var(--transition-fast)',
          fontWeight: 500,
        }}
      >
        <Icon size={20} />
        {label}
      </Link>
    );
  };

  return (
    <div className="app-container">
      {/* Mobile Header */}
      <div className="mobile-header" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1rem',
        backgroundColor: 'var(--bg-card)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-color)',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        '@media (min-width: 769px)': { display: 'none' } // Simple workaround for inline styles
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '1.25rem' }}>
          <CheckSquare color="var(--accent-primary)" />
          TaskFlow
        </div>
        <button className="btn btn-secondary" onClick={() => setSidebarOpen(!isSidebarOpen)} style={{ padding: '0.5rem' }}>
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Sidebar */}
      <div 
        className="glass-panel"
        style={{
          width: '280px',
          height: '100vh',
          position: 'fixed',
          top: 0,
          left: isSidebarOpen ? 0 : '-280px',
          transition: 'left var(--transition-normal)',
          zIndex: 50,
          display: 'flex',
          flexDirection: 'column',
          padding: '1.5rem',
          borderRight: '1px solid var(--border-color)',
          borderTopLeftRadius: 0,
          borderBottomLeftRadius: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700, fontSize: '1.5rem', marginBottom: '2rem', color: 'var(--text-primary)' }}>
          <CheckSquare size={28} color="var(--accent-primary)" />
          TaskFlow
        </div>

        <nav style={{ flex: 1 }}>
          <NavItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavItem to="/tasks" icon={CheckSquare} label="My Tasks" />
        </nav>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: 'auto', paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
          <button 
            className="btn btn-secondary" 
            onClick={toggleTheme}
            style={{ width: '100%', justifyContent: 'flex-start' }}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
          
          <button 
            className="btn btn-danger" 
            onClick={handleLogout}
            style={{ width: '100%', justifyContent: 'flex-start' }}
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 40,
          }}
        />
      )}

      {/* Main Content Area */}
      <div 
        style={{ 
          flex: 1, 
          paddingLeft: '280px',
          transition: 'padding-left var(--transition-normal)'
        }}
        className="content-wrapper"
      >
        <div className="main-content" style={{ marginTop: '4rem', '@media (min-width: 769px)': { marginTop: 0 } }}>
          <Outlet />
        </div>
      </div>
      
      {/* CSS overrides for responsive layout */}
      <style>{`
        @media (max-width: 768px) {
          .mobile-header { display: flex !important; }
          .content-wrapper { padding-left: 0 !important; }
        }
        @media (min-width: 769px) {
          .glass-panel[style*="left: -280px"] { left: 0 !important; }
          .mobile-header { display: none !important; }
          .content-wrapper .main-content { margin-top: 0 !important; }
        }
      `}</style>
    </div>
  );
};

export default Layout;
