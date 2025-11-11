import React from "react";

const Card = ({ image, title, description, buttonText }) => {
  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
      />

      <div className="p-5">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">{title}</h2>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{description}</p>

        <button className="bg-black text-white py-2 px-4 rounded-md font-medium hover:bg-gray-800 transition cursor-pointer">
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export default Card;
