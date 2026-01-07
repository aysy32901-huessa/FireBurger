import React from "react";
import Navbar from "./components/Navbar/Navbar.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Menu from "./components/Menu/Menu.jsx";
import ImageTextSection from "./components/ImageTextSection/ImageTextSection.jsx";
import BestSellers from "./components/BestSellers/BestSellers.jsx";
import SpecialOffers from "./components/SpecialOffers/SpecialOffers.jsx";
import Testimonials from "./components/Testimonials/Testimonials.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Footer from "./components/Footer/Footer.jsx";
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Menu />
      <ImageTextSection />
      <BestSellers />
      <SpecialOffers />
      <Testimonials /> 
      <Contact />
      <Footer />
    </>
  );
}

export default App;
