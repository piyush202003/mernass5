import React from "react";
import useFetch from "./useFetch";
import "./ProductList.css";

const shades = [
  "#FF5733", "#33FF57", "#3357FF", "#F1C40F",
  "#8E44AD", "#E67E22", "#1ABC9C", "#E74C3C",
  "#2C3E50", "#D35400", "#27AE60", "#2980B9",
  "#C0392B", "#16A085", "#F39C12", "#7F8C8D",
  "#9B59B6", "#BDC3C7", "#34495E", "#95A5A6"
];

const ProductList = () => {
  const { data, loading, error } = useFetch(
    "https://api.escuelajs.co/api/v1/products"
  );

  if (loading) return <p className="loading">Loading...</p>;
  if (error) return <p className="error">Error: {error}</p>;

  const products = data?.slice(0, 20) || [];

  return (
    <div className="product-list">
      {products.map((product, index) => (
        <div key={product.id} className="product-card">
          <div
            className="color-square"
            style={{ backgroundColor: shades[index % shades.length] }}
          >
            <span className="square-text">600x600</span>
          </div>
          <h3>{shades[index % shades.length]}</h3>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
