import React, { memo, useCallback, useState } from 'react'
import "./navbar.modules.css";
import { IoCallOutline } from "react-icons/io5";
import { FaBars, FaTimes } from "react-icons/fa";
import { FaRegEnvelope, FaFacebookF, FaTwitter, FaLinkedinIn, FaSquareInstagram, FaYoutube } from "react-icons/fa6";
import { Link } from 'react-router-dom';

function Navbar() {
  const [open, setOpen] = useState(false);

  const toggleMenu = useCallback(() => {
    setOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <nav className="navbarBox">
      <div className="mainNav">
        <div className="logoBox">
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
        </div>

        {/* Menu */}
        <div className={`navItem ${open ? "navActive" : ""}`}>
          <Link to="/" className="navLink" aria-hidden="true" tabIndex={-1} onClick={closeMenu}></Link>
          <Link to="/home" className="navLink" onClick={closeMenu}><h4>HOME</h4></Link>
          <Link to="/about" className="navLink" onClick={closeMenu}><h4>ABOUT</h4></Link>
          <Link to="/facilities" className="navLink" onClick={closeMenu}><h4>FACILITIES</h4></Link>
          <Link to="/contacts" className="navLink" onClick={closeMenu}><h4>CONTACTS</h4></Link>
        </div>

        {/* Toggle Button */}
        <div className="menuIcon" onClick={toggleMenu} role="button" aria-label="Toggle navigation menu" aria-expanded={open}>
          {open ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      <div className="contactBar">
        <div className="contactInfo">
          <IoCallOutline className="callIcon" />
          <p className="callNum">+91 97345 67890</p>
          <i className="fa-regular fa-envelope mailIcon" aria-hidden="true">
            <FaRegEnvelope />
          </i>
          <p className="emailText">medixhospital@gmail.com</p>
        </div>

        <div className="socialIcons">
          <i className="fa-brands fa-facebook-f" aria-hidden="true"><FaFacebookF /></i>
          <i className="fa-brands fa-twitter" aria-hidden="true"><FaTwitter /></i>
          <i className="fa-brands fa-linkedin-in" aria-hidden="true"><FaLinkedinIn /></i>
          <i className="fab fa-instagram-square" aria-hidden="true"><FaSquareInstagram /></i>
          <i className="fa-brands fa-youtube" aria-hidden="true"><FaYoutube /></i>
        </div>
      </div>
    </nav>
  )
}

export default memo(Navbar);
