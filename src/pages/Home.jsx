import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";
import Footer from "../components/Footer";

function Home() {

  const navigate = useNavigate();

  return (
    <>
      <div className="home-wrapper">

        {/* HERO */}
        <section className="hero-modern">

          <img
            className="hero-bg"
            src="images/bg.jpg"
            alt="Fashion"
          />

          <div className="hero-overlay"></div>

          <div className="hero-content">
            <h1>
              Elevate Your Style.
              <br />
              Own Your Wardrobe.
            </h1>

            <p>
              Your intelligent digital wardrobe for
              planning, pairing and styling effortlessly.
            </p>

            <div className="hero-actions">
              <button
                className="primary-btn"
                onClick={() => navigate("/signup")}
              >
                Start Styling
              </button>

              <button
                className="outline-btn"
                onClick={() => navigate("/wardrobe")}
              >
                View Collection
              </button>
            </div>
          </div>

        </section>

        {/* FEATURES */}
        <section className="features-modern">

          <div className="feature-box">
            <div className="icon">👗</div>
            <h3>Smart Organization</h3>
            <p>
              Categorize, filter and store
              every outfit beautifully.
            </p>
          </div>

          <div className="feature-box">
            <div className="icon">🌤</div>
            <h3>Weather Aware</h3>
            <p>
              Get outfit suggestions
              based on real-time weather.
            </p>
          </div>

          <div className="feature-box">
            <div className="icon">📅</div>
            <h3>Outfit Planner</h3>
            <p>
              Schedule your looks
              and stay ahead in style.
            </p>
          </div>

        </section>

      </div>

      {/* Footer only in Home */}
      <Footer />
    </>
  );
}

export default Home;