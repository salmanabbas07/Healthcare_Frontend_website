import { lazy, Suspense } from "react";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import "./App.css";

import { Routes, Route } from "react-router-dom";
import Home from "./components/home/Home";
// import About from "./components/about/About";
// Unused direct import in App.jsx (Facilities is rendered inside Home and Sevice; kept per preservation guidelines):
import Facilities from "./components/facilities/Facilities";
import Scrolltotop from "./components/scrolltotop/Scrolltotop";

// Code-split secondary routes so initial "/" bundle only loads Home-critical JS/CSS
// Original eager imports kept commented for reference:
// import Contacts from "./components/contacts/Contacts";
// import Ab from "./components/ab/Ab";
// import Sevice from "./components/service/Sevice";
const Ab = lazy(() => import("./components/ab/Ab"));
const Sevice = lazy(() => import("./components/service/Sevice"));
const Contacts = lazy(() => import("./components/contacts/Contacts"));

// Preserve reference to Facilities so eslint no-unused-vars isn't triggered while keeping original import intact
void Facilities;

function App() {
  return (
    <div className="boss">
      {/* <Router> */}

        <Scrolltotop/>
        <Navbar />

      {/* </Router> */}


      {/* <Home/> */}

      <Suspense fallback={<div style={{ minHeight: "65vh" }} aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<Ab />} />
          <Route path="/facilities" element={<Sevice/>} />
          <Route path="/contacts" element={<Contacts />} />
        </Routes>
      </Suspense>

      <Footer />
    </div>
  );
}

export default App;
