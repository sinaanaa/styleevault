import React, { useRef } from "react";
import { Link } from "react-router-dom";
import emailjs from "@emailjs/browser";
import "../styles/Footer.css";


function Footer() {

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_ell74ma",
      "template_1x0gj2n",
      form.current,
      "9UVaTTY0-2l7Smd53"
    )
    .then(() => {
      alert("Message sent successfully!");
      e.target.reset();
    })
    .catch((error) => {
      console.log(error);
      alert("Failed to send message");
    });
  };

  return (
    <footer className="footer-modern">

      <div className="footer-grid">

        {/* Brand */}
        <div className="footer-section brand">
          <h2>StyleVault</h2>
          <p>
            Elevate your style with smart outfit planning,
            weather-based suggestions and AI styling.
          </p>
        </div>

        {/* Navigation */}
        <div className="footer-section">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/wardrobe">Wardrobe</Link>
          <Link to="/planner">Planner</Link>
          <Link to="/login">Login</Link>
        </div>

        
        {/* Social */}
        <div className="footer-section">
          <h4>Connect</h4>
          <div className="social-row">
            <span className="social-icon">📸</span>
            <span className="social-icon">🐦</span>
            <span className="social-icon">🌐</span>
          </div>
        </div>

        {/* Contact Form */}
        <div className="footer-section">
          <h4>Review Us</h4>

          <form ref={form} onSubmit={sendEmail} className="footer-contact">

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />

            <textarea
              name="message"
              placeholder="Message"
              required
            />

            <button type="submit">Send</button>

          </form>
        </div>


      </div>

      
      <div className="footer-bottom-modern">
        © {new Date().getFullYear()} StyleVault — Designed with 🤎
      </div>

      

    </footer>
  );
}

export default Footer;