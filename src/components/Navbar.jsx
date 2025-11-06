import React, { useState, useEffect } from 'react';
import { FiSearch, FiPhone, FiMail, FiMenu, FiX } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-logo">EnergyCorp</div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <li><a href="#home">HOME</a></li>
          <li><a href="#about">ABOUT</a></li>
          <li><a href="#home">SERVICES</a></li>
          <li><a href="#contact">CONTACT</a></li>
        </ul>
        <div className="navbar-icons">
          <FiSearch className="icon" />
          <div className="contact-info">
            <FiPhone className="icon" /> +12 127 3002 001
          </div>
          <div className="contact-info">
            <FiMail className="icon" /> hello@yourdomain.io
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;