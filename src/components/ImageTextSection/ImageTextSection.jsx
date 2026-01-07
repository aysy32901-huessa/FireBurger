import React from "react";
import "./ImageTextSection.css";

const ImageTextSection = () => {
  const handleClick = () => {
    alert("Check our special offers! 🍔");
  };

  return (
    <section className="image-text-section">
      <div className="image-container">
        <img
          src="https://images.pexels.com/photos/1639565/pexels-photo-1639565.jpeg"
          alt="Delicious Burger"
        />
      </div>
      <div className="text-container">
        <h2 style={{ color: "#ff1a1a" }}>Our Special Burgers</h2>
        <p style={{ color: "#ffd700" }}>Made with fresh ingredients</p>
        <p style={{ color: "#00ffcc" }}>Cooked to perfection</p>
        <p style={{ color: "#ffffff" }}>A taste you will never forget!</p>
        <button className="text-btn" onClick={handleClick}>
          See More
        </button>
      </div>
    </section>
  );
};

export default ImageTextSection;
