import React from "react";
import "../styles/ProductCard.css";

const ProductCard = ({ name, description, price, url }) => {
  return (
    <div className="product-card">
      <h3>{name}</h3>
      <p>{description}</p>
      <p className="product-price">{price}</p>
      <a className="product-button" href={url}>
        {name} kaufen
      </a>
    </div>
  );
};

export default ProductCard;
