import React from 'react';
// Added 'Languages' and 'Cloud' icons for the new features
import { Lightbulb, Users, MessageSquare, ShieldCheck, MoonStar, Bot, Languages, Cloud } from 'lucide-react'; // Importing icons
import "../styles/about.css";

const About = () => (
  <div className="about-page">
    {/* Hero Header Section */}
    <section className="about-hero-section">
      <div className="about-hero-content">
        <h2 className="about-title">
          About <span>Globingo!</span>
        </h2>
        <p className="about-subtitle">
          Connecting the world, one seamless conversation at a time.
        </p>
      </div>
    </section>

    {/* Mission/Vision Section */}
    <section className="mission-vision-section">
      <div className="mission-card">
        <Lightbulb size={40} className="mission-icon" />
        <h3>Our Mission</h3>
        <p>
          At Globingo, our mission is to break down linguistic barriers, fostering
          understanding and collaboration across cultures. We believe everyone deserves
          the freedom to connect, share, and communicate without limits.
        </p>
      </div>
      <div className="vision-card">
        <Users size={40} className="vision-icon" />
        <h3>Our Vision</h3>
        <p>
          We envision a world where language is no longer an obstacle, but a bridge.
          Through innovative technology and user-centric design, Globingo aims to be
          the leading platform for global, real-time communication.
        </p>
      </div>
    </section>

    {/* Key Features Section */}
    <section className="about-features-section">
      <h3 className="features-heading">Why Globingo Stands Out:</h3>
      <div className="features-grid">
        <div className="feature-item">
          <MessageSquare size={32} className="feature-icon" />
          <h4>Real-time Translation</h4>
          <p>Instantly translate messages in over 100 languages, making global chats effortless.</p>
        </div>
        <div className="feature-item">
          <Bot size={32} className="feature-icon" />
          <h4>Intelligent AI Assistant</h4>
          <p>Our smart chatbot assists with grammar, suggestions, and provides on-demand help.</p>
        </div>
        <div className="feature-item">
          <ShieldCheck size={32} className="feature-icon" />
          <h4>Secure & Private</h4>
          <p>Your conversations are protected with robust security protocols and user authentication.</p>
        </div>
        <div className="feature-item">
          <MoonStar size={32} className="feature-icon" />
          <h4>Adaptive UI/UX</h4>
          <p>Enjoy a beautiful, responsive interface with light/dark mode support for personalized comfort.</p>
        </div>
        {/* New Feature Item 1 */}
        <div className="feature-item">
          <Languages size={32} className="feature-icon" />
          <h4>Extensive Language Library</h4>
          <p>Access a vast library of languages, ensuring you can connect with almost anyone, anywhere.</p>
        </div>
        {/* New Feature Item 2 */}
        <div className="feature-item">
          <Cloud size={32} className="feature-icon" />
          <h4>Cloud-Powered Performance</h4>
          <p>Benefit from fast, reliable translation powered by scalable cloud infrastructure.</p>
        </div>
      </div>
    </section>

    {/* Concluding Paragraph */}
    <section className="about-conclusion-section">
      <p>
        Globingo isn't just an app; it's a movement towards a more connected and inclusive global community.
        Join us in building bridges, one conversation at a time.
      </p>
    </section>
  </div>
);

export default About;
