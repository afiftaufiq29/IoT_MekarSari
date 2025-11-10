// src/components/Navbar.js
import React, { useState } from 'react';
import './css/Navbar.css';

const Navbar = ({ currentPage, setCurrentPage }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleNavClick = (page) => {
    setCurrentPage(page);
    setIsMobileOpen(false);
  };

  return (
    <header className="navbar">
      {/* Brand dengan Logo */}
      <div className="navbar-brand">
        <div className="brand-logo">
          <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="#27ae60"/>
            <path d="M16 6L19 10H13L16 6Z" fill="white"/>
            <path d="M8 14L11 18H5L8 14Z" fill="white"/>
            <path d="M24 14L27 18H21L24 14Z" fill="white"/>
            <path d="M13 22L16 26L19 22H13Z" fill="white"/>
            <circle cx="16" cy="16" r="4" fill="#2ecc71"/>
            <path d="M12 12L14 14M20 12L18 14M12 20L14 18M20 20L18 18" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </div>
        Smart Farming Desa 🌾
      </div>

      {/* Tombol Hamburger */}
      <button 
        className="hamburger-menu"
        aria-label="Toggle navigation"
        aria-expanded={isMobileOpen}
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? '✕' : '☰'}
      </button>

      {/* Navigasi */}
      <nav className={`nav-links ${isMobileOpen ? 'mobile-open' : ''}`}>
        <button 
          className={`nav-button ${currentPage === 'monitoring' ? 'active' : ''}`}
          onClick={() => handleNavClick('monitoring')}
        >
          📊 Dashboard Monitoring
        </button>
        <button 
          className={`nav-button ${currentPage === 'edukasi' ? 'active' : ''}`}
          onClick={() => handleNavClick('edukasi')}
        >
          🌱 Pusat Edukasi
        </button>
      </nav>
    </header>
  );
};

export default Navbar;