"use client";
import React from "react";

const product = {
  id: 1,
  name: "Premium Cricket Bat",
  price: "PKR 10000",
  img: "/e.jpeg", // apni image public folder me daal dein
};

const HomePage = () => {
  return (
    <main className="min-h-screen bg-gradient-to-r from-orange-100 to-yellow-100 px-6 py-12 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col md:flex-row items-center gap-10 max-w-5xl w-full border border-orange-300">
        
        {/* Text Left */}
        <div className="flex-1">
          <h1 className="text-5xl font-extrabold text-orange-700 mb-6">
            {product.name}
          </h1>
          <p className="text-gray-700 text-xl mb-6">{product.price}</p>
          <button className="bg-orange-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-orange-800 transition">
            Buy Now
          </button>
        </div>

        {/* Image Right */}
        <div className="flex-1 flex justify-center">
          <img
            src={product.img}
            alt={product.name}
            className="w-full max-w-sm rounded-lg shadow-md"
          />
        </div>
      </div>
    </main>
  );
};

export default HomePage;
