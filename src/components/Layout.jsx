import React from 'react';
import { Link } from 'react-router-dom';
import './Layout.css'; // We'll create this later or use inline styles for now

const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <header className="app-header">
        <Link to="/" className="logo">❤️ LoveLink</Link>
      </header>
      <main className="app-content">
        {children}
      </main>
      <footer className="app-footer">
        <p>Made with ❤️ for Valentine's Day</p>
      </footer>
    </div>
  );
};

export default Layout;
