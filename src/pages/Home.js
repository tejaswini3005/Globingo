import React from 'react';
import { Globe, Zap, Bot } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import "../styles/home.css";
import heroImage from "../assets/image.png";

const Home = () => {
  const navigate = useNavigate();

  const handleStartChattingClick = () => {
    navigate('/login');
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <br></br> <br></br> <br></br>
      <section className="hero-section">
        <div className="hero-content">
          <h2 className="home-title">
            Welcome to <span>Globingo</span>
          </h2>
          <p className="home-subtitle">
            Real-time multilingual chat that breaks barriers and builds connections worldwide.
          </p>
          <button className="cta-button" onClick={handleStartChattingClick}>
            Start Chatting Now
          </button>
        </div>
        <div className="hero-image-container">
          <img
            src={heroImage}
            alt="Globingo Interface"
            className="hero-image"
            loading="lazy"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://placehold.co/600x400/007bff/ffffff?text=Image+Not+Found";
            }}
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h3 className="features-heading">Why Choose Globingo?</h3>
        <div className="features">
          <div className="feature-card">
            <Globe size={48} className="feature-icon" />
            <h3>Multilingual Support</h3>
            <p>Chat in over 100+ languages with auto-detection and smooth translation.</p>
          </div>
          <div className="feature-card">
            <Zap size={48} className="feature-icon" />
            <h3>Instant Translation</h3>
            <p>Messages translated instantly as you type — no delays, no confusion.</p>
          </div>
          <div className="feature-card">
            <Bot size={48} className="feature-icon" />
            <h3>Smart Assistant</h3>
            <p>Grammar fixes, phrase suggestions, and emoji predictions — powered by AI.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
