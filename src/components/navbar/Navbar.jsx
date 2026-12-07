import React, { memo, useCallback, useState } from 'react';
import './navbar.modules.css';
import { IoCallOutline } from 'react-icons/io5';
import { FaBars, FaTimes } from 'react-icons/fa';
import {
  FaRegEnvelope,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaSquareInstagram,
  FaYoutube,
} from 'react-icons/fa6';
import { Link, NavLink, useLocation } from 'react-router-dom';

function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isHomeActive = pathname === '/' || pathname === '/home';

  const toggleMenu = useCallback(() => {
    setOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <nav className="navbarBox">
      <div className="mainNav">
        <Link to="/" className="logoBox" onClick={closeMenu}>
          <picture>
            <source
              type="image/webp"
              srcSet="/images/opt/final-logo-1x.webp 1x, /images/opt/final-logo-2x.webp 2x"
            />
            <img
              src="/images/opt/final-logo.png"
              alt="Medix Logo"
              width={150}
              height={94}
              decoding="async"
              fetchPriority="high"
            />
          </picture>
          <h1 className="logoText">MEDIX</h1>
        </Link>

        {/* Menu */}
        <div className={`navItem ${open ? 'navActive' : ''}`}>
          <Link
            to="/home"
            className={`navLink ${isHomeActive ? 'activeLink' : ''}`}
            onClick={closeMenu}
          >
            <h4>HOME</h4>
          </Link>
          <NavLink
            to="/about"
            className={({ isActive }) => `navLink ${isActive ? 'activeLink' : ''}`}
            onClick={closeMenu}
          >
            <h4>ABOUT</h4>
          </NavLink>
          <NavLink
            to="/facilities"
            className={({ isActive }) => `navLink ${isActive ? 'activeLink' : ''}`}
            onClick={closeMenu}
          >
            <h4>FACILITIES</h4>
          </NavLink>
          <NavLink
            to="/contacts"
            className={({ isActive }) => `navLink ${isActive ? 'activeLink' : ''}`}
            onClick={closeMenu}
          >
            <h4>CONTACTS</h4>
          </NavLink>
        </div>

        {/* Toggle Button */}
        <button
          type="button"
          className="menuIcon"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      <div className="contactBar">
        <div className="contactInfo">
          <IoCallOutline className="callIcon" aria-hidden="true" />
          <a href="tel:+919734567890" className="callNum">+91 97345 67890</a>
          <span className="mailIcon" aria-hidden="true">
            <FaRegEnvelope />
          </span>
          <a href="mailto:medixhospital@gmail.com" className="emailText">medixhospital@gmail.com</a>
        </div>

        <div className="socialIcons">
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Medix Hospital Facebook">
            <FaFacebookF />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Medix Hospital Twitter">
            <FaTwitter />
          </a>
          <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="Medix Hospital LinkedIn">
            <FaLinkedinIn />
          </a>
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Medix Hospital Instagram">
            <FaSquareInstagram />
          </a>
          <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" aria-label="Medix Hospital YouTube">
            <FaYoutube />
          </a>
        </div>
      </div>
    </nav>
  );
}

export default memo(Navbar);
