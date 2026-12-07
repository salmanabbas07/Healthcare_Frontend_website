import React, { memo } from "react";
import { useNavigate } from "react-router-dom";
import { navigateToSection } from "../../utils/navigationHelpers";
import "./Hero.modules.css";

function Hero() {
  const navigate = useNavigate();

  return (
    <div>
      <section className="hero">
        <div className="heroContent">
          <h1 className="heroTitle">WELCOME TO MEDIX HOSPITAL</h1>
          <h2 className="heroSubtitle">
            Best Healthcare Solution <br /> In Your City
          </h2>
          <div className="heroButtons">
            <button
              type="button"
              className="heroBtn heroBtnOutline"
              id="appoint_btn"
              onClick={() => navigateToSection(navigate, "appointment-section", "/facilities")}
            >
              Appointment
            </button>
            <button
              type="button"
              className="heroBtn heroBtnSolid"
              onClick={() => navigateToSection(navigate, "find-doctor", "/about")}
            >
              Find Doctor
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default memo(Hero);
