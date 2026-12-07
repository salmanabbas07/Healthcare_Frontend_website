import React, { memo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { navigateToSection } from '../../utils/navigationHelpers';
import './Appointment.modules.css';

const INITIAL_FORM = {
  department: '',
  doctor: '',
  name: '',
  email: '',
  date: '',
  time: '',
};

function Appointment() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status) setStatus(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { department, doctor, name, email, date, time } = formData;
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!department || !doctor || !trimmedName || !trimmedEmail || !date || !time) {
      setStatus({ type: 'error', text: 'Please fill in all appointment details.' });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    setStatus({
      type: 'success',
      text: 'Thank you for your interest! This is a demo appointment form. Backend integration is not available, so your appointment has not been booked.',
    });
    setFormData(INITIAL_FORM);
  };

  return (
    <div id="appointment-section" className="main">
      <div className="component">
        <h1 className="appoint-head">APPOINTMENT</h1>
        <h2 className="appoint-sub-head">Make An Appontment <br />For Your Family</h2>
        <p className="appoint-para">
          We provide trusted and comprehensive healthcare services for you and your family,
          supported by experienced doctors and modern medical facilities. Our goal is to make
          quality healthcare easily accessible through a simple and hassle-free appointment
          booking process. Choose the right department, select your preferred doctor, and
          schedule your visit at a convenient time without long waiting hours.
          <br /><br />
          From routine checkups to specialized treatments, we are committed to delivering
          personalized care with compassion, safety, and medical excellence. Your health and
          comfort remain our top priority at every step of your journey with us.
        </p>

        <div className="button">
          <button
            type="button"
            className="doctor"
            onClick={() => navigateToSection(navigate, 'find-doctor', '/about')}
          >
            Find Doctor
          </button>
          <button
            type="button"
            className="read"
            onClick={() => navigate('/about')}
          >
            Read More
          </button>
        </div>
      </div>

      <div className="application-form">
        <h3 className="application-form-heading">Book An Appointment</h3>
        <form onSubmit={handleSubmit} noValidate>
          <div className="row-form">
            <select
              name="department"
              className="dd"
              aria-label="Choose Department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="">Choose Department</option>
              <option value="Orthopedics">Orthopedics</option>
              <option value="Cardiology">Cardiology</option>
              <option value="Neurology">Neurology</option>
            </select>
            <select
              name="doctor"
              className="dd"
              aria-label="Select Doctor"
              value={formData.doctor}
              onChange={handleChange}
              required
            >
              <option value="">Select Doctor</option>
              <option value="Dr. Priya Saxena">Dr. Priya Saxena</option>
              <option value="Dr. Amit Sharma">Dr. Amit Sharma</option>
              <option value="Dr. Suresh Gupta">Dr. Suresh Gupta</option>
            </select>
          </div>

          <div className="row-form">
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

          <div className="row-form">
            <input
              type="date"
              name="date"
              placeholder="Date"
              aria-label="Appointment Date"
              value={formData.date}
              onChange={handleChange}
              required
            />
            <input
              type="time"
              name="time"
              placeholder="Time"
              aria-label="Appointment Time"
              value={formData.time}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit">Make An Appointment</button>

          {status && (
            <p className={`form-feedback form-feedback--${status.type}`} role="status">
              {status.text}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default memo(Appointment);
