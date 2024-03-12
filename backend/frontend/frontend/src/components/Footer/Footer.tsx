import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <section className="footer-section">
          <h4>About TripSync</h4>
          <p>
            TripSync is your go-to travel planner, making group trips easy and
            fun.
          </p>
        </section>
        <section className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <Link to="/about">About Us</Link> 
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <Link to="/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms">Terms of Service</Link>
            </li>
          </ul>
        </section>
        <section className="footer-section">
          <h4>Contact Us</h4>
          <p>Email: support@tripsync.com</p>
          <p>Phone: +123 456 7890</p>
        </section>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} TripSync. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
