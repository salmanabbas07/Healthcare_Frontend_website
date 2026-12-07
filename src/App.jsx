import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import Home from "./components/home/Home";
import Scrolltotop from "./components/scrolltotop/Scrolltotop";
import "./App.css";

// Code-split secondary routes so initial "/" bundle loads quickly
const Ab = lazy(() => import("./components/ab/Ab"));
const Sevice = lazy(() => import("./components/service/Sevice"));
const Contacts = lazy(() => import("./components/contacts/Contacts"));

function App() {
  return (
    <div className="boss">
      <Scrolltotop />
      <Navbar />

      <Suspense fallback={<div style={{ minHeight: "65vh" }} aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<Ab />} />
          <Route path="/facilities" element={<Sevice />} />
          <Route path="/contacts" element={<Contacts />} />
        </Routes>
      </Suspense>

      <Footer />
    </div>
  );
}

export default App;
