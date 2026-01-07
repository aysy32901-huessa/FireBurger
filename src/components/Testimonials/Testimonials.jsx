import React from "react";
import "./Testimonials.css";

const testimonials = [
  {
    id: 1,
    name: "John Doe",
    rating: "⭐⭐⭐⭐⭐",
    text: "Best burgers I've ever had! Absolutely delicious and fresh.",
    img: "https://images.pexels.com/photos/3758008/pexels-photo-3758008.jpeg",
  },
  {
    id: 2,
    name: "Jane Smith",
    rating: "⭐⭐⭐⭐",
    text: "Great taste and fast delivery. Highly recommend FireBurger!",
    img: "https://images.pexels.com/photos/1153372/pexels-photo-1153372.jpeg",
  },
  {
    id: 3,
    name: "Mike Johnson",
    rating: "⭐⭐⭐⭐⭐",
    text: "Amazing flavors and perfect cooking. My new favorite spot!",
    img: "https://images.pexels.com/photos/6150419/pexels-photo-6150419.jpeg",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials">
      <h2>What Our Customers Say</h2>
      <div className="testimonials-container">
        {testimonials.map((t) => (
          <div className="testimonial-card" key={t.id}>
            <img src={t.img} alt={t.name} className="avatar" />
            <h3>{t.name}</h3>
            <p className="rating">{t.rating}</p>
            <p className="text">{t.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
