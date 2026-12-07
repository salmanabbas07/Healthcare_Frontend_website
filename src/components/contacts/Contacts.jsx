import React, { memo, useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaTelegramPlane } from "react-icons/fa";
import { scrollToSection } from "../../utils/navigationHelpers";
import "./Contacts.modules.css";

const INITIAL_CONTACT_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function Contacts() {
  const [formData, setFormData] = useState(INITIAL_CONTACT_FORM);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status) setStatus(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setStatus({ type: "error", text: "Please fill in all fields before sending." });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    setStatus({
      type: "success",
      text: "Thank you for trying our website! This is a demo project, and form submissions are currently not connected to a backend. No information has been sent or stored.",
    });
    setFormData(INITIAL_CONTACT_FORM);
  };

  return (
    <div className="contact">
      <div className="heading-container">
        <h2 className="heading">ANY QUESTIONS?</h2>
        <h1 className="para">
          Please Feel Free to
          <br />
          Contact Us
        </h1>
      </div>

      {/* Cards Section */}
      <div className="cards-container">
        <div
          className="contact-card"
          role="button"
          tabIndex={0}
          onClick={() => scrollToSection("map-section")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              scrollToSection("map-section");
            }
          }}
        >
          <div className="icon">
            <FaTelegramPlane />
          </div>
          <h3>1254 Balaganj, Lucknow, Uttar Pradesh</h3>
        </div>

        <a href="tel:+919734567890" className="contact-card">
          <div className="icon">
            <FaPhoneAlt />
          </div>
          <h3>+91 97345 67890</h3>
        </a>

        <a href="mailto:medixhospital@gmail.com" className="contact-card">
          <div className="laptop-card">
            <div className="icon">
              <FaEnvelope />
            </div>
            <h3>medixhospital@gmail.com</h3>
          </div>
        </a>
      </div>

      <div id="map-section" className="map-section">
        <div className="map-wrapper">
          <iframe
            title="Medix Hospital Location Map"
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3558.960393994174!2d80.8756601!3d26.8729994!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bffec1bf73e65%3A0x89b2a062442b63b2!2sMedix%20Hospital!5e0!3m2!1sen!2sin!4v1767178806314!5m2!1sen!2sin"
            width="1500"
            height="750"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>

          {/* Contact Form */}
          <div className="contact-form">
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />

              <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>

              <button type="submit">Send Message</button>

              {status && (
                <p className={`form-feedback form-feedback--${status.type}`} role="status">
                  {status.text}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(Contacts);
