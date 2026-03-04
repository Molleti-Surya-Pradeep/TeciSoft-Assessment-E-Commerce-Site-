import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../services/api";
import { CartContext } from "../context/CartContext";
import Loader from "../components/ui/Loader";
import Button from "../components/ui/Button";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetchProductById(id).then(setProduct).catch(console.error);
  }, [id]);

  if (!product) return <Loader />;

  return (
    <div style={{ display: "flex", gap: "2rem", padding: "2rem" }}>
      <img
        src={product.image}
        alt={product.title}
        style={{ width: "300px", objectFit: "contain" }}
      />
      <div>
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <h2>${product.price}</h2>
        <Button onClick={() => addToCart(product)}>Add to Cart</Button>
      </div>
    </div>
  );
};

export default ProductDetails;
