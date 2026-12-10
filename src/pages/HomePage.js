import React from "react";
import HeroSection from "../frontend/components/HeroSection";
import ProductGrid from "../frontend/components/ProductGrid";

const HomePage = () => {
  return (
    <div>
      <HeroSection />
      <h2 className="text-2xl font-bold text-center mt-8">Drei Käufe</h2>
      <ProductGrid />
    </div>
  );
};

export default HomePage;
