import React, { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import Button from "../ui/Button";
import "./CartItem.css";

const CartItem = ({ item }) => {
  const { removeFromCart, addToCart } = useContext(CartContext);

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} />
      <div>
        <h3>{item.title}</h3>
        <p>
          Price: ${item.price} × {item.quantity} = $
          {(item.price * item.quantity).toFixed(2)}
        </p>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <Button onClick={() => addToCart(item)}>+</Button>
          <Button onClick={() => removeFromCart(item.id)} primary={false}>
            Remove
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
