import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";

const Cart = () => {
  const { cart } = useContext(CartContext);

  if (!cart.length)
    return <h2 style={{ textAlign: "center" }}>Your cart is empty</h2>;

  return (
    <div style={{ maxWidth: "800px", margin: "2rem auto" }}>
      {cart.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}
      <CartSummary />
    </div>
  );
};

export default Cart;
