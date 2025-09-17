import React, { useState } from "react";
import { FiSearch, FiShoppingBag, FiPlay, FiMenu } from "react-icons/fi";

export default function Hero({ product }) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  ``;

  return (
    <section className="w-full bg-white">
      <nav className="flex justify-between items-center py-6 px-28 md:px-16">
        <h1 className="text-2xl font-bold text-orange-500 ms-10">
          Dom<span className="text-black">izo</span>
        </h1>

        <ul className="hidden md:flex gap-8 text-gray-600">
          <li className="font-medium text-black cursor-pointer">Home</li>
          <li className="cursor-pointer">Products</li>
          <li className="cursor-pointer">Sales</li>
          <li className="cursor-pointer">Contact</li>
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <FiSearch size={22} className="cursor-pointer" />
          <FiShoppingBag size={22} className="cursor-pointer" />
          <button className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition">
            Sign In
          </button>
        </div>

        <button
          className="md:hidden me-10 pe-5"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <FiMenu size={24} />
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-1 p-6 bg-white shadow-md">
          <a href="#" className="text-black">
            Home
          </a>
          <a href="#">Products</a>
          <a href="#">Sales</a>
          <a href="#">Contact</a>
          <div className="flex gap-4 mt-2">
            <FiSearch size={22} />
            <FiShoppingBag size={22} />
          </div>
          <button className="bg-orange-500 text-white px-5 py-2 rounded-full mt-4">
            Sign In
          </button>
        </div>
      )}

      <div className="flex flex-col md:flex-row items-center justify-around gap-20 px-10 md:px-16 py-14">
        <div className="max-w-lg space-y-6 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold leading-snug">
            Style your interior with{" "}
            <span className="text-orange-500">{product.highlight}</span>
          </h1>
          <p className="text-gray-500 py-3">{product.description}</p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
            <button className="bg-orange-500 text-white px-6 py-3 rounded-full hover:bg-orange-600 transition">
              Browse Now
            </button>
            <button className="flex items-center gap-2">
              <span className="p-3 border-2 border-orange-500 rounded-full">
                <FiPlay className="text-orange-500" />
              </span>
              <span className="font-medium">Watch Demo</span>
            </button>
          </div>

          <div className="flex items-center gap-2 pt-3 justify-center md:justify-start flex-nowrap">
            <div className="flex -space-x-3">
              {product.users.map((user, index) => (
                <img
                  key={index}
                  src={user}
                  alt="user"
                  className="w-10 h-10 rounded-full border-2 border-white shadow"
                />
              ))}
            </div>
            <span className="text-gray-500 text-sm whitespace-nowrap">
              Used by {product.userCount.toLocaleString()} people globally
            </span>
          </div>
        </div>

        <div className="relative mt-10 md:mt-0">
          <img
            src={selectedColor.image}
            alt={product.name}
            className="max-w-sm mx-auto"
          />

          <div className="absolute -bottom-8 left-60 -translate-x-1/2 bg-white rounded-xl shadow-lg p-4 flex flex-col gap-2">
            <div className="flex justify-between">
              <div>
                <h3 className="font-bold">{product.name}</h3>
                <p className="text-sm text-gray-500">{product.style}</p>
              </div>
              <span className="font-bold">${product.price}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500">Color</span>
              {product.colors.map((color, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedColor(color)}
                  className={`w-5 h-5 rounded-full border-2 ${
                    selectedColor.code === color.code
                      ? "border-green-500"
                      : "border-transparent"
                  }`}
                  style={{ backgroundColor: color.code }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
