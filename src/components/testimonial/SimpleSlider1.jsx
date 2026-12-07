import { memo } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Doctors from "./doctors/Doctors";
import "./SimpleSlider.modules.css";
import { useNearViewport } from "../../utils/mediaHelpers";

const TESTIMONIAL_SETTINGS = {
  dots: true,
  // Fixed typo (`arrow` -> `arrows`) so hidden off-screen slick arrows do not overflow 320px viewports on /facilities:
  // arrow: false,
  arrows: false,
  infinite: true,
  // speed: 500,
  // autoplay: true,
  // autoplaySpeed: 3000,
  // slidesToShow: 1,
  // slidesToScroll: 1,
};

const TESTIMONIALS = [
  {
    image: "/images/crousal1.jpg",
    description:
      "Doctors are often praised for their kindness, understanding, and gentle approach, making patients feel safe.",
    patient: "John Smith ",
    profession: "Student",
  },
  {
    image: "/images/crousal2.jpg",
    description:
      "Patients value doctors who demonstrate deep knowledge and skill, especially in complex procedures.",
    patient: "Michael Johnson",
    profession: "Developer",
  },
  {
    image: "/images/crousal3.jpg",
    description:
      "Testimonials frequently mention doctors patiently answering questions, explaining diagnoses, and detailing treatment plans, reducing anxiety.",
    patient: "Emily Clark",
    profession: "Teacher",
  },
];

function SimpleSlider() {
  const [wrapRef, nearViewport] = useNearViewport();

  return (
    <div ref={wrapRef} className="testimonial-section">
      <div className="card">
        <h2 className="service">TESTIMONIAL</h2>
        <h1 className="excellent">
          Patients Say About
          <br />
          Our Services
        </h1>
      </div>

      <Slider {...TESTIMONIAL_SETTINGS}>
        {TESTIMONIALS.map((item) => (
          <Doctors
            key={item.patient}
            image={item.image}
            description={item.description}
            patient={item.patient}
            profession={item.profession}
            eager={nearViewport}
          />
        ))}
      </Slider>
    </div>
  );
}

export default memo(SimpleSlider);
