import React from "react";
import "./Hero.css";

const Hero = () => {
  const handleClick = () => {
    alert("Let's order some burgers! 🍔"); // Toast Message بسيط
  };

  return (
    <section
      className="hero"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="hero-text">
        <h1 style={{ color: "#ff1a1a" }}>Welcome to FireBurger</h1>
        <h2 style={{ color: "#ffd700" }}>The best burgers in town</h2>
        <h3 style={{ color: "#00ffcc" }}>Fresh ingredients, amazing taste</h3>
        <p style={{ color: "#ffffff" }}>
          Order online or visit us in person to enjoy the ultimate burger experience.
        </p>
        <button className="hero-btn" onClick={handleClick}>
          Order Now
        </button>
      </div>
    </section>
  );
};

export default Hero;
