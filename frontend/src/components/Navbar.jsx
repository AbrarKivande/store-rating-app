import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Store, LogOut, Settings as SettingsIcon } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  const name = localStorage.getItem('name');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('name');
    navigate('/login');
  };

  if (!token) return null; // Don't show navbar on login/register

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <Store size={24} />
        <span>RateMyStore</span>
      </Link>
      
      <div className="navbar-nav">
        {role === 'ADMIN' && (
          <>
            <Link to="/admin" className={`nav-link ${location.pathname === '/admin' ? 'active' : ''}`}>Dashboard</Link>
            <Link to="/stores" className={`nav-link ${location.pathname === '/stores' ? 'active' : ''}`}>Stores</Link>
          </>
        )}
        
        {role === 'USER' && (
          <Link to="/stores" className={`nav-link ${location.pathname === '/stores' ? 'active' : ''}`}>Browse Stores</Link>
        )}

        {role === 'OWNER' && (
          <Link to="/owner" className={`nav-link ${location.pathname === '/owner' ? 'active' : ''}`}>Dashboard</Link>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: '1rem', borderLeft: '1px solid var(--border-color)', paddingLeft: '1rem' }}>
          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Welcome, {name}</span>
          <Link to="/settings" className="nav-link" title="Settings">
            <SettingsIcon size={20} />
          </Link>
          <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.5rem' }} title="Logout">
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
