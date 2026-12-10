import React from "react";
import "../styles/HeroSection.css";

const HeroSection = () => (
  <section id="home" className="hero">
    <div className="hero-overlay">
      <h1>Drei Käufe, die es schon gibt</h1>
      <p>Grundlage, WordCaps 2 und das Coach Kit. Jeder Button öffnet die bestehende Verkaufsseite.</p>
      <a className="hero-jump" href="#products">Zu den drei Käufen</a>
    </div>
  </section>
);

export default HeroSection;
