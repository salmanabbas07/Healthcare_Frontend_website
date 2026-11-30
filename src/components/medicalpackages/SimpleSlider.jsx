import { memo, useEffect, useMemo, useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

import Card from "./medicalcard/Card";
import "./medicalcard/Card.modules.css";
import { useNearViewport } from "../../utils/mediaHelpers";

const BASE_SLIDER_SETTINGS = {
  dots: false,
  arrows: true,
  infinite: true,
  speed: 900,
  slidesToScroll: 1,
  autoplay: true,          // 🔥 autoplay ON
  autoplaySpeed: 2000,
  // Unused duplicate key removed to fix ESLint no-dupe-keys / Vite build warning (original line preserved):
  // speed: 900,           // slide move speed (smooth)
  cssEase: "ease-in-out", // 🔥 smooth animation
  // pauseOnHover: true,      // hover pe ruk jaaye
  // pauseOnFocus: false,
};

const MEDICAL_PACKAGES = [
  {
    images: "/images/one.jpg",
    title1: "Heart Treatment",
    title2: "Modern Cath Lab",
    title3: "High Success Rate",
    title4: "Post Surgery Care",
  },
  {
    images: "/images/two.jpg",
    title1: "Emergency Care",
    title2: "Instant Ambulance Support",
    title3: "Advanced ICU Facility",
    title4: "Fast Medical Response",
  },
  {
    images: "/images/three.jpg",
    title1: "Dental Care",
    title2: "Painless Treatment",
    title3: "Certified Dentists",
    title4: "Affordable Packages",
  },
  {
    images: "/images/four.jpg",
    title1: "General Health",
    title2: "Routine Health Checkups",
    title3: "Qualified Doctors",
    title4: "Personalized Care",
  },
  {
    images: "/images/five.jpg",
    title1: "Orthopedic Care",
    title2: "Bone & Joint Specialists",
    title3: "Physiotherapy Support",
    title4: "Modern Surgery Methods",
  },
  {
    images: "/images/six.jpg",
    title1: "Child Care",
    title2: "Special Pediatric Doctors",
    title3: "Vaccination Programs",
    title4: "Friendly Environment",
  },
];

function getResponsiveSlidesToShow() {
  if (typeof window === "undefined") return 3;
  if (window.matchMedia("(max-width: 576px)").matches) return 1;
  if (window.matchMedia("(max-width: 1000px)").matches) return 2;
  return 3;
}

function SimpleSlider() {
  // Work around react-slick 0.31 matchMedia mount bug where initial mobile load renders 3 narrow slides
  const [slidesToShow, setSlidesToShow] = useState(getResponsiveSlidesToShow);
  const [sectionRef, nearViewport] = useNearViewport();

  useEffect(() => {
    const mqMobile = window.matchMedia("(max-width: 576px)");
    const mqTablet = window.matchMedia("(max-width: 1000px)");
    const update = () => setSlidesToShow(getResponsiveSlidesToShow());

    mqMobile.addEventListener("change", update);
    mqTablet.addEventListener("change", update);
    return () => {
      mqMobile.removeEventListener("change", update);
      mqTablet.removeEventListener("change", update);
    };
  }, []);

  const settings = useMemo(
    () => ({
      ...BASE_SLIDER_SETTINGS,
      slidesToShow,
    }),
    [slidesToShow]
  );

  return (
    <section className="pricing-section" ref={sectionRef}>
      <div id="medical_packages_heading">
        <h1>MEDICAL PACKAGES</h1>
        <h2 className="display-3 fw-bold mt-4">Awesome Medical <br/>Programs</h2>
      </div>
      
      <div className="curve-bg"></div>

      <div className="slider-wrapper">
        <Slider key={slidesToShow} {...settings}>
          {MEDICAL_PACKAGES.map((pkg) => (
            <Card
              key={pkg.title1}
              images={pkg.images}
              title1={pkg.title1}
              title2={pkg.title2}
              title3={pkg.title3}
              title4={pkg.title4}
              eager={nearViewport}
            />
          ))}
        </Slider>
      </div>
    </section>
  );
}

export default memo(SimpleSlider);
