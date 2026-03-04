import React, { useState, useEffect } from "react";
import { fetchProducts } from "../services/api";
import ProductGrid from "../components/product/ProductGrid";
import Loader from "../components/ui/Loader";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>All Products</h1>
      <ProductGrid products={products} />
    </div>
  );
};

export default Home;
