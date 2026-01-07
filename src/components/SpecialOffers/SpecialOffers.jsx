import React from "react";
import "./SpecialOffers.css";

const specialOffers = [
  {
    id: 1,
    name: "Burger Combo",
    description: "Classic burger + fries + drink",
    price: "$12.99",
    img: "https://images.pexels.com/photos/10679779/pexels-photo-10679779.jpeg",
  },
  {
    id: 2,
    name: "Cheese Feast",
    description: "Double cheese burger + cheese fries",
    price: "$14.99",
    img: "https://images.pexels.com/photos/28976231/pexels-photo-28976231.jpeg",
  },
  {
    id: 3,
    name: "Veggie Special",
    description: "Veggie burger + salad + drink",
    price: "$11.99",
    img: "https://images.pexels.com/photos/5490968/pexels-photo-5490968.jpeg",
  },
  {
    id: 4,
    name: "Spicy Thrill",
    description: "Spicy burger + nachos + drink",
    price: "$13.99",
    img: "https://images.pexels.com/photos/2474658/pexels-photo-2474658.jpeg",
  },
];

const SpecialOffers = () => {
  const handleOrder = (name) => {
    alert(`You ordered: ${name} 🍔`);
  };

  return (
    <section className="special-offers">
      <h2>Special Offers</h2>
      <div className="offers-container">
        {specialOffers.map((offer) => (
          <div className="offer-card" key={offer.id}>
            <img src={offer.img} alt={offer.name} />
            <h3>{offer.name}</h3>
            <p className="description">{offer.description}</p>
            <p className="price">{offer.price}</p>
            <button onClick={() => handleOrder(offer.name)}>Order Now</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SpecialOffers;
