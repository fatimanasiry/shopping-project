import React from "react";

import lampImg from "../../assets/images/lamp.png";
import chair1 from "../../assets/images/grayChair.png";
import chair2 from "../../assets/images/shortChair-rem.png";
import chair3 from "../../assets/images/longChair-rem.png";
import chair4 from "../../assets/images/grayChair.png";
import chair5 from "../../assets/images/middleChair-rem.png";
import chair6 from "../../assets/images/shortChair-rem.png";

const products = [
  { name: "Slim Dining Chair", price: 240, img: chair1 },
  { name: "Slim Dining Chair", price: 240, img: chair2 },
  { name: "Slim Dining Chair", price: 240, img: chair3 },
  { name: "Slim Dining Chair", price: 240, img: chair4 },
  { name: "Slim Dining Chair", price: 240, img: chair5 },
  { name: "Slim Dining Chair", price: 240, img: chair6 },
];

export default function ProductsSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">PRODUCTS</h2>
        <div className="space-x-6 text-gray-600">
          <button className="text-orange-500 font-semibold">*All</button>
          <button>Furniture</button>
          <button>Wallpaper</button>
          <button>Additional</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {/* Left Large Image */}
        <div className="md:col-span-1 lg:col-span-1">
          <img
            src={lampImg}
            alt="Lamp"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>

        <div className="md:col-span-2 lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <div key={index} className="text-center">
              <div className="h-48 w-52 bg-gray-100 overflow-hidden">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full	 h-48 object-contain rounded-lg mb-2"
                />
              </div>
              <div className="flex justify-start gap-16">
                <h3 className="text-sm font-medium">{product.name}</h3>
                <p className="text-orange-500 font-semibold">
                  ${product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
