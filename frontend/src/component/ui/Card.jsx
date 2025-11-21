import React from "react";

export const Card = ({ children, className = "" }) => {
  return (
    <div
      className={`bg-gray-800 shadow-lg rounded-2xl transition-transform transform hover:scale-105 ${className}`}
    >
      {children}
    </div>
  );
};
