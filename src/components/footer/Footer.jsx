import { memo, useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.modules.css';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { IoIosMail, IoIosArrowForward } from 'react-icons/io';
import { IoCall } from 'react-icons/io5';
import { FaFacebook } from 'react-icons/fa';
import { AiFillInstagram, AiFillTwitterCircle } from 'react-icons/ai';
import { FaLinkedin } from 'react-icons/fa6';

const FOOTER_LINKS = [
  { label: 'Home', to: '/home' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Services', to: '/facilities' },
  { label: 'Meet The Team', to: '/about#our_doctor' },
  { label: 'Latest Blog', to: '/home#blog_box' },
  { label: 'Contact Us', to: '/contacts' },
];

function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    setNewsletterStatus({
      type: 'success',
      text: 'Thank you for trying our website! This is a demo project, and form submissions are currently not connected to a backend. No information has been sent or stored.',
    });
    setNewsletterEmail('');
  };

  return (
    <div className="footer-container-start">
      <div className="footer-container">
        <div className="footer-col">
          <h3>Get In Touch</h3>
          <p>
            At Medix Hospital, your health is our priority. Contact us for expert medical care,
            personalized treatment, and compassionate support you can trust.
          </p>
          <Link to="/contacts#map-section" className="location-holder">
            <FaMapMarkerAlt className="loc-icon" aria-hidden="true" />
            <p>1254 Balaganj, Lucknow, Uttar Pradesh</p>
          </Link>
          <a href="mailto:medixhospital@gmail.com" className="location-holder">
            <IoIosMail className="loc-icon" aria-hidden="true" />
            <p>medixhospital@gmail.com</p>
          </a>
          <a href="tel:+919734567890" className="location-holder">
            <IoCall className="loc-icon" aria-hidden="true" />
            <p>+91 97345 67890</p>
          </a>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          {FOOTER_LINKS.map((item) => (
            <Link key={`quick-${item.label}`} to={item.to} className="location-holder">
              <IoIosArrowForward id="arrow_icon" aria-hidden="true" />
              <p>{item.label}</p>
            </Link>
          ))}
        </div>

        <div className="footer-col">
          <h3>Popular Links</h3>
          {FOOTER_LINKS.map((item) => (
            <Link key={`popular-${item.label}`} to={item.to} className="location-holder">
              <IoIosArrowForward id="arrow_icon" aria-hidden="true" />
              <p>{item.label}</p>
            </Link>
          ))}
        </div>

        <div className="footer-col footer-col-newsletter">
          <h3>Newsletter</h3>
          <form className="newsletter-box" onSubmit={handleSubscribe} noValidate>
            <input
              type="email"
              placeholder="Your Email"
              aria-label="Newsletter email"
              value={newsletterEmail}
              onChange={(e) => {
                setNewsletterEmail(e.target.value);
                if (newsletterStatus) setNewsletterStatus(null);
              }}
              required
            />
            <button type="submit">Sign Up</button>
          </form>
          {newsletterStatus && (
            <p
              className={`newsletter-feedback newsletter-feedback--${newsletterStatus.type}`}
              role="status"
            >
              {newsletterStatus.text}
            </p>
          )}

          <div className="footer-col">
            <div className="follow-header">
              <h3 className="follow-us">Follow Us</h3>
              <div className="contact-icon-holder">
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fb-holder"
                  aria-label="Medix Hospital Facebook"
                >
                  <FaFacebook className="contact-icon" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fb-holder"
                  aria-label="Medix Hospital Twitter"
                >
                  <AiFillTwitterCircle className="contact-icon" />
                </a>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fb-holder"
                  aria-label="Medix Hospital LinkedIn"
                >
                  <FaLinkedin className="contact-icon" />
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fb-holder"
                  aria-label="Medix Hospital Instagram"
                >
                  <AiFillInstagram className="contact-icon" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="last-footer-holder">
        <div className="last-msg-holder-left">
          <span className="copy-icon">&copy;</span>
          <span className="mid-msg">Medix Hospital</span>
          <span className="last-msg">. All Rights Reserved.</span>
        </div>
        <div className="last-msg-holder-right">
          <span className="last-msg">Designed by</span>
          <span className="mid-msg">Medix Developer</span>
        </div>
      </div>
    </div>
  );
}

export default memo(Footer);
