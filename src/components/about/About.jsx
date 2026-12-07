import React, { memo } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserDoctor, FaBedPulse, FaMicroscope, FaTruckMedical } from "react-icons/fa6";
import { navigateToSection } from "../../utils/navigationHelpers";
import "./About.modules.css";

function About({ eager = false }) {
  const navigate = useNavigate();

  const handleKeyActivate = (e, targetId, fallbackRoute) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      navigateToSection(navigate, targetId, fallbackRoute);
    }
  };

  return (
    <section id="about">
      <div id="about_flex">
        <div id="about_img">
          <picture>
            <source
              type="image/webp"
              srcSet="/images/opt/scope-600.webp 600w, /images/opt/scope-1000.webp 1000w"
              sizes="(max-width: 900px) 90vw, 40vw"
            />
            <img
              src="/images/opt/scope-800.jpg"
              alt="Doctor examining diagnostic samples under a microscope at Medix Hospital"
              width={1000}
              height={668}
              loading={eager ? "eager" : "lazy"}
              decoding="async"
            />
          </picture>
        </div>
        <div id="about_us" className="about-content">
          <h2>ABOUT US</h2>

          <h1 className="section-heading-lg">
            Best Medical Care For Yourself <br /> and Your Family
          </h1>
          <p>
            Miracles Medix Cradle, the best delivery hospital in lucknow, features
            modern infrastructure and a team of skilled specialists for a safe
            childbirth experience. Our services encompass prenatal care, baby
            delivery, and postnatal assistance. Our "Miracles Medix delivery
            package" offers discounted lab tests, imaging studies, expert
            consultations, baby delivery, and unique 'wow services'. Prioritizing
            the health and happiness of both mother and newborn, we are the
            trusted choice for exceptional maternity care.
          </p>

          <div id="about_icon">
            <i
              id="about-icon"
              role="button"
              tabIndex={0}
              onClick={() => navigateToSection(navigate, "our_doctor", "/about")}
              onKeyDown={(e) => handleKeyActivate(e, "our_doctor", "/about")}
            >
              <FaUserDoctor aria-hidden="true" />
              <h2 className="badge-title-top">Qualified</h2>
              <h2 id="icon_h2">Doctor</h2>
            </i>
            <i
              id="about-icon"
              role="button"
              tabIndex={0}
              onClick={() => navigateToSection(navigate, "facilities-section", "/facilities")}
              onKeyDown={(e) => handleKeyActivate(e, "facilities-section", "/facilities")}
            >
              <FaBedPulse aria-hidden="true" />
              <h2 className="badge-title-top">Emergency</h2>
              <h2 id="icon_h2">Services</h2>
            </i>
            <i
              id="about-icon"
              role="button"
              tabIndex={0}
              onClick={() => navigateToSection(navigate, "facilities-section", "/facilities")}
              onKeyDown={(e) => handleKeyActivate(e, "facilities-section", "/facilities")}
            >
              <FaMicroscope aria-hidden="true" />
              <h2 className="badge-title-top">Accurate</h2>
              <h2 id="icon_h2">Testing</h2>
            </i>
            <i
              id="about-icon"
              role="button"
              tabIndex={0}
              onClick={() => navigateToSection(navigate, "facilities-section", "/facilities")}
              onKeyDown={(e) => handleKeyActivate(e, "facilities-section", "/facilities")}
            >
              <FaTruckMedical aria-hidden="true" />
              <h2 className="badge-title-top">Free</h2>
              <h2 id="icon_h2">Ambulance</h2>
            </i>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(About);
