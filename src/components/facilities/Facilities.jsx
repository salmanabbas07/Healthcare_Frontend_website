import React, { memo } from "react";
// import { Outlet } from "react-router";
import { FaUserDoctor, FaBedPulse } from "react-icons/fa6";
import { FaStethoscope, FaAmbulance } from "react-icons/fa";
import { GiMedicines } from "react-icons/gi";
import { MdBloodtype } from "react-icons/md";
import "./Facilities.modules.css";

const FACILITIES_LIST = [
  {
    Icon: FaUserDoctor,
    title: "Emergency Care",
    description:
      "24/7 emergency medical services with trained doctors and staff to handle critical situations quickly, safely, and effectively.",
  },
  {
    Icon: FaBedPulse,
    title: "Operation & Surgery",
    description:
      "Advanced surgical procedures performed by experienced surgeons using modern equipment and high safety standards.",
  },
  {
    Icon: FaStethoscope,
    title: "Outdoor Checkup",
    description:
      "Regular outpatient checkups with expert doctors to diagnose health issues early and provide timely medical advice.",
  },
  {
    Icon: FaAmbulance,
    title: "Ambulance Service",
    description:
      "Fast and reliable ambulance services equipped with essential life-support facilities for emergency patient transportation.",
  },
  {
    Icon: GiMedicines,
    title: "Medicine & Pharmacy",
    description:
      "In-house pharmacy providing genuine medicines and healthcare products prescribed by certified medical professionals.",
  },
  {
    Icon: MdBloodtype,
    title: "Blood Testing",
    description:
      "Accurate blood testing and diagnostic services using modern laboratories to ensure reliable and timely reports.",
  },
];

function Facilities() {
  return (
    <div className="facility">
      <div className="head-container">
        <h2 className="head">SERVICES</h2>
        <h1 className="paragraph">
          Excellent Medical
          <br />
          Services
        </h1>
      </div>

      {/* Cards Section */}
      <div className="cards-card">
        {FACILITIES_LIST.map((item) => {
          const IconComponent = item.Icon;
          return (
            <div className="facilities-card" key={item.title}>
              <div className="symbol">
                <IconComponent />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default memo(Facilities);
