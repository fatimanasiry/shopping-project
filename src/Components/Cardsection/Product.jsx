import React from "react";
import { FaStar, FaPlus } from "react-icons/fa";

import coffeeTableImg from "../../assets/images/firstChair.png";
import readingChairImg from "../../assets/images/longChair-rem.png";
import coatHangerImg from "../../assets/images/middleChair-rem.png";
import shortchairImg from "../../assets/images/shortChair-rem.png";

const TrendingProduct = () => {
  const products = [
    {
      name: "Circular Coffee Table",
      price: "$380",
      rating: 5,
      image: coffeeTableImg,
    },
    {
      name: "Reading Chair",
      price: "$380",
      rating: 5,
      image: readingChairImg,
    },
    {
      name: "Circular Coffee Table",
      price: "$380",
      rating: 5,
      image: shortchairImg,
    },
    {
      name: "Afteroom Coat Hanger",
      price: "$380",
      rating: 5,
      image: coatHangerImg,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Trending Product
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          There are our most - loved furniture pieces - trending for their sleek
          design, comfort and perfect fit for modern interiors
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product, index) => (
          <div
            key={index}
            className="bg-white rounded-lg overflow-hidden duration-300"
          >
            <div className="h-66 w-66 bg-gray-100 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="py-4 ">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {product.name}
              </h3>
              <div className="text-orange-400 flex text-2xl mb-3">
                {Array(product.rating)
                  .fill()
                  .map((_, i) => (
                    <FaStar key={i} />
                  ))}
              </div>
              <div className="flex justify-between mt-4">
                <p className="text-black font-medium text-xl">
                  {product.price}
                </p>
                <button className="bg-orange-500 text-white p-2 rounded-full hover:bg-orange-600 transition">
                  <FaPlus />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingProduct;
