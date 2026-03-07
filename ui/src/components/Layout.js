import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/App.css';

const Layout = ({ children }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="app-logo">
          <span>WhatsApp SMS</span>
        </div>
        <nav className="app-nav">
          <Link to="/messages">Messages</Link>
          <button type="button" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </header>
      <main className="app-main">{children}</main>
    </div>
  );
};

export default Layout;