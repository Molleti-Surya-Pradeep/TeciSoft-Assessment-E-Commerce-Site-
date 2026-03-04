import React from "react";
import "./Button.css";

const Button = ({ children, onClick, primary = true, disabled = false }) => {
  return (
    <button
      className={`btn ${primary ? "btn-primary" : "btn-secondary"}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
