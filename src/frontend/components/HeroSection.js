import React from "react";
import "../styles/HeroSection.css";

const HeroSection = () => (
  <section id="home" className="hero">
    <div className="hero-overlay">
      <h1>Zwei Käufe, die es schon gibt</h1>
      <p>WordCaps 2 und das Coach Kit. Jeder Button öffnet die bestehende Verkaufsseite.</p>
      <a className="hero-jump" href="#products">Zu den zwei Käufen</a>
    </div>
  </section>
);

export default HeroSection;
