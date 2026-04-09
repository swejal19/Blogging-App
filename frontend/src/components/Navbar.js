import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout, getCurrentUser, isAuthenticated } from '../api';

const Navbar = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const authenticated = isAuthenticated();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">BlogSpace</Link>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        {authenticated ? (
          <>
            <Link to="/create" className="btn btn-sm">+ New Post</Link>
            <div className="navbar-user">
              {/* <div className="author-avatar" style={{ width: '36px', height: '36px', fontSize: '0.8rem' }}>
                {getInitials(user?.name)}
              </div> */}
              <span>{user?.name}</span>
              <button onClick={handleLogout} className="btn btn-logout">
                Logout
              </button>
            </div>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn btn-sm">Get Started</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;