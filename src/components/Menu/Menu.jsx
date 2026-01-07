import React, { useState } from "react";
import "./Menu.css";

const burgers = [
  {
    id: 1,
    name: "Classic Burger",
    price: "$8.99",
    rating: 4.5,
    image: "https://images.pexels.com/photos/1556698/pexels-photo-1556698.jpeg",
    description: ["Juicy beef patty", "Fresh lettuce", "Cheddar cheese"],
  },
  {
    id: 2,
    name: "Cheese Burger",
    price: "$9.99",
    rating: 4.8,
    image: "https://images.pexels.com/photos/1251198/pexels-photo-1251198.jpeg",
    description: ["Melted cheese", "Tomato", "Crispy bacon"],
  },
  {
    id: 3,
    name: "Veggie Burger",
    price: "$7.99",
    rating: 4.2,
    image: "https://images.pexels.com/photos/750073/pexels-photo-750073.jpeg",
    description: ["Grilled veggies", "Avocado", "Spicy sauce"],
  },
  {
    id: 4,
    name: "Double Burger",
    price: "$12.99",
    rating: 4.9,
    image: "https://images.pexels.com/photos/5908289/pexels-photo-5908289.jpeg",
    description: ["Double patty", "Extra cheese", "Special sauce"],
  },
  {
    id: 5,
    name: "Bacon Burger",
    price: "$10.99",
    rating: 4.7,
    image: "https://images.pexels.com/photos/5865440/pexels-photo-5865440.jpeg",
    description: ["Crispy bacon", "Cheese", "Lettuce & tomato"],
  },
];

const Menu = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Slider controls for Mobile
  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % burgers.length);
  };

  const prevCard = () => {
    setCurrentIndex((prev) => (prev - 1 + burgers.length) % burgers.length);
  };

  return (
    <section className="menu">
      <h2>Our Menu</h2>

      <div className="menu-cards">
        {/** Desktop: show all, Mobile: show only currentIndex */}
        {burgers.map((burger, index) => {
          const isVisible = window.innerWidth <= 768 ? index === currentIndex : true;
          return (
            <div
              className={`card ${isVisible ? "visible" : "hidden"}`}
              key={burger.id}
            >
              <img src={burger.image} alt={burger.name} />
              <h3>{burger.name}</h3>
              <p className="price">{burger.price}</p>
              <p className="rating">Rating: {burger.rating} ⭐</p>
              <div className="description">
                {burger.description.map((line, i) => (
                  <p key={i} style={{ color: `hsl(${i * 60}, 100%, 70%)` }}>
                    {line}
                  </p>
                ))}
              </div>
              <button
                className="order-btn"
                onClick={() => alert(`Ordered: ${burger.name} 🍔`)}
              >
                Order Now
              </button>
            </div>
          );
        })}
      </div>

      {/* Slider arrows for mobile */}
      <div className="slider-buttons">
        <button onClick={prevCard}>⬅</button>
        <button onClick={nextCard}>➡</button>
      </div>
    </section>
  );
};

export default Menu;
