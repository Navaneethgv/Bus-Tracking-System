import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="app-header">
      <div className="header-container">
        <div className="logo">
          <Link to="/">Gov Bus Tracking</Link>
        </div>
        <nav className="main-nav">
          <ul>
            <li>
              <Link to="/">Buses</Link>
            </li>
            <li>
              <Link to="/map">Live Map</Link>
            </li>
            <li>
              <Link to="/safety">Safety Info</Link>
            </li>
            <li>
              <Link to="/admin/login">Admin</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;