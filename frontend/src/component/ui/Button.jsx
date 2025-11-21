import React from "react";

export const Button = ({ children, className = "", onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        w-full py-2 px-4 rounded-lg font-semibold
        bg-gradient-to-r from-yellow-500 to-orange-500
        hover:from-yellow-400 hover:to-orange-400
        text-gray-900 shadow-md transition-all
        ${className}
      `}
    >
      {children}
    </button>
  );
};