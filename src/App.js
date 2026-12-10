import React from "react";
import HeroSection from "./frontend/components/HeroSection";
import ProductGrid from "./frontend/components/ProductGrid";
import Footer from "./frontend/components/Footer";
import Navigation from "./frontend/components/Navigation";

const App = () => {
  return (
    <div>
      <Navigation />
      <HeroSection />
      <ProductGrid />
      <Footer />
    </div>
  );
};

export default App;
