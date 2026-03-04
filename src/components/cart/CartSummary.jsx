import React, { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { Link } from "react-router-dom";
import Button from "../ui/Button";
import "./CartSummary.css";

const CartSummary = () => {
  const { total } = useContext(CartContext);

  return (
    <div className="cart-summary">
      <h3>Total: ${total.toFixed(2)}</h3>
      <Link to="/checkout">
        <Button>Proceed to Checkout</Button>
      </Link>
    </div>
  );
};

export default CartSummary;
