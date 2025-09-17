import React from "react";
import sofaImg from "../../assets/images/ChairgLamp.png";
import chairImg from "../../assets/images/grayChair.png";

function Card() {
  return (
    <div className="max-w-7xl mx-auto px-0 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col md:flex-row items-center justify-between bg-red-100 rounded-lg px-16 transition-all duration-300">
          <div className="md:w-1/2 mb-4 md:mb-0">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Long Sofa</h2>
            <p className="text-gray-600 mb-4">Structure almost highlights</p>
            <button className="text-orange-500 font-medium hover:text-orange-600 transition-colors">
              SHOP NOW
            </button>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="w-64 h-64 flex items-center justify-center">
              <img
                src={sofaImg}
                alt="Long Sofa"
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between bg-blue-50 rounded-lg px-16 transition-all duration-300">
          <div className="md:w-1/2 mb-4 md:mb-0">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Dining Chair
            </h2>
            <p className="text-gray-600 mb-4">Structure almost highlights</p>
            <button className="text-orange-500 font-medium hover:text-orange-600 transition-colors">
              SHOP NOW
            </button>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="w-64 h-64 flex items-center justify-center">
              <img
                src={chairImg}
                alt="Dining Chair"
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;
