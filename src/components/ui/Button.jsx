import React from "react";

const Button = ({
  type = "button",
  onClick,
  children,
  disabled = false,
  loading = false,
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={
        (className,
        "bg-black w-full py-4 px-6 text-white rounded-md hover:bg-gray-800 flex justify-center items-center text-center cursor-pointer duration-300 transition-all")
      }
    >
      {children}
    </button>
  );
};

export default Button;
