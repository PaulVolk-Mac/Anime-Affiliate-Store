import React from "react";
import ProductCard from "./ProductCard";
import realProducts from "../products";

const ProductGrid = ({ products = realProducts }) => {
  return (
    <div className="product-grid" id="products">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          description={product.description}
          price={product.price}
          url={product.url}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
