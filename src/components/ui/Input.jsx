import React from "react";
import "./Input.css";

const Input = ({ value, onChange, placeholder, type = "text" }) => {
  return (
    <input
      className="custom-input"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      type={type}
    />
  );
};

export default Input;
