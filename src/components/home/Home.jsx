import { lazy, Suspense } from "react";
import Hero from "../hero/Hero";
import About from "../about/About";
import Facilities from "../facilities/Facilities";
import Appointment from "../appointment/Appointment";
import Ourdoctor from "../ourdoctor/Ourdoctor";
import Healthcare from "../healthcare/Healthcare";
import Blog from "../blog/Blog";

// Lazy-load react-slick carousel sections (below the fold) to split slick-carousel JS/CSS out of critical initial bundle
// Original eager imports preserved in comments:
// import SimpleSlider from "../medicalpackages/SimpleSlider";
// import SimpleSlider1 from "../testimonial/SimpleSlider1";
const SimpleSlider = lazy(() => import("../medicalpackages/SimpleSlider"));
const SimpleSlider1 = lazy(() => import("../testimonial/SimpleSlider1"));

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Facilities />
      <Appointment />
      <Suspense fallback={<div style={{ minHeight: "clamp(580px, 75vw, 920px)" }} aria-hidden="true" />}>
        <SimpleSlider />
      </Suspense>
      <Ourdoctor />
      <Healthcare />
      <Suspense fallback={<div style={{ minHeight: "clamp(420px, 55vw, 560px)" }} aria-hidden="true" />}>
        <SimpleSlider1 />
      </Suspense>
      <Blog />
    </>
  );
}
