import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* About Section */}
        <div className="footer-about">
          <h3>About FireBurger</h3>
          <p>
            FireBurger is your ultimate destination for juicy, delicious burgers
            made with fresh ingredients. Come taste the fire in every bite!
          </p>
        </div>

        {/* Contact Section */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Phone: +20 123 456 7890</p>
          <p>WhatsApp: +20 987 654 3210</p>
          <p>Email: info@fireburger.com</p>
        </div>

        {/* Social Media Section */}
        <div className="footer-social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
              <i className="fab fa-facebook-f"></i> Facebook
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
              <i className="fab fa-instagram"></i> Instagram
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noreferrer">
              <i className="fab fa-twitter"></i> Twitter
            </a>
            <a href="https://www.youtube.com" target="_blank" rel="noreferrer">
              <i className="fab fa-youtube"></i> YouTube
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 FireBurger. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
