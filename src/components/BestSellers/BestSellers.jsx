import React from "react";
import "./BestSellers.css";

const bestBurgers = [
  {
    id: 1,
    name: "Classic Burger",
    price: "$8.99",
    rating: "⭐⭐⭐⭐",
    description: "Juicy beef, fresh lettuce, and tomatoes",
    img: "https://images.pexels.com/photos/3616956/pexels-photo-3616956.jpeg",
  },
  {
    id: 1,
    name: "Classic Burger",
    price: "$8.99",
    rating: "⭐⭐⭐⭐",
    description: "Juicy beef, fresh lettuce, and tomatoes",
    img: "https://images.pexels.com/photos/29250659/pexels-photo-29250659.jpeg",
  },
  {
    id: 3,
    name: "Veggie Delight",
    price: "$7.99",
    rating: "⭐⭐⭐⭐",
    description: "Grilled veggie patty, fresh greens, avocado",
    img: "https://images.pexels.com/photos/4958948/pexels-photo-4958948.jpeg",
  },
  {
    id: 4,
    name: "Spicy Burger",
    price: "$10.99",
    rating: "⭐⭐⭐⭐⭐",
    description: "Spicy jalapeno, pepper jack, hot sauce",
    img: "https://images.pexels.com/photos/974458/pexels-photo-974458.jpeg",
  },
];

const BestSellers = () => {
  const handleOrder = (name) => {
    alert(`You ordered: ${name} 🍔`);
  };

  return (
    <section className="best-sellers">
      <h2>Best Sellers</h2>
      <div className="cards-container">
        {bestBurgers.map((burger) => (
          <div className="burger-card" key={burger.id}>
            <img src={burger.img} alt={burger.name} />
            <h3>{burger.name}</h3>
            <p className="price">{burger.price}</p>
            <p className="rating">{burger.rating}</p>
            <p className="description">{burger.description}</p>
            <button onClick={() => handleOrder(burger.name)}>Order Now</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BestSellers;
