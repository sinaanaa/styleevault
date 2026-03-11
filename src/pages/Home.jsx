import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";
import Footer from "../components/Footer";

function Home() {

  const navigate = useNavigate();

  // Check if user is logged in
  const handleCreateWardrobe = () => {
    const user = localStorage.getItem("user");

    if (user) {
      navigate("/wardrobe");
    } else {
      navigate("/signup");
    }
  };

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
              Categorize, filter and store every outfit beautifully.
            </p>
          </div>

          <div className="feature-box">
            <div className="icon">🌤</div>
            <h3>Weather Aware</h3>
            <p>
              Get outfit suggestions based on real-time weather.
            </p>
          </div>

          <div className="feature-box">
            <div className="icon">📅</div>
            <h3>Outfit Planner</h3>
            <p>
              Schedule your looks and stay ahead in style.
            </p>
          </div>

        </section>


        {/* HOW IT WORKS */}
        <section className="how-it-works">

          <h2>How StyleVault Works</h2>

          <div className="steps">

            <div className="step">
              <span>1</span>
              <h4>Add Your Clothes</h4>
              <p>
                Upload your outfits and build your
                personal digital wardrobe.
              </p>
            </div>

            <div className="step">
              <span>2</span>
              <h4>Plan Your Outfits</h4>
              <p>
                Mix and match pieces to create
                perfect combinations.
              </p>
            </div>

            <div className="step">
              <span>3</span>
              <h4>Stay Stylish</h4>
              <p>
                Get recommendations and
                plan your looks ahead.
              </p>
            </div>

          </div>

        </section>


        {/* STYLE INSPIRATION */}
        <section className="inspiration">

          <h2>Style Inspiration</h2>

          <div className="inspiration-grid">

            <img src="images/1.jpg" alt="style" />
            <img src="images/2.jpg" alt="style" />
            <img src="images/3.jpg" alt="style" />
            <img src="images/4.jpg" alt="style" />

          </div>

        </section>


        {/* CALL TO ACTION */}
        <section className="cta">

          <h2>Start Organizing Your Wardrobe Today</h2>
          <p>
            Build your smart wardrobe and discover
            a new way of styling every day.
          </p>

          <button
            className="primary-btn"
            onClick={handleCreateWardrobe}
          >
            Create Your Wardrobe
          </button>

        </section>

      </div>

      <Footer />

    </>
  );
}

export default Home;