import React from "react";
import { FaUser, FaCalendarAlt } from "react-icons/fa";
import sofaImg from "../../assets/images/sofa.png";
import chairImg from "../../assets/images/chair.png";

export default function WordgBlogs() {
  return (
    <div className="font-sans">
      <section className="bg-blue-50 py-12 px-16">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-12">
          <div className="text-center md:text-left max-w-lg">
            <p className="text-sm text-center text-gray-950 mb-2">
              Word Best Sofa
            </p>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              SALE ENDS IN 1 DAY
            </h1>
            <button className="bg-black text-white px-6 py-2 rounded-full font-medium hover:bg-gray-800 transition mx-auto block">
              Order Now
            </button>
          </div>

          <div className="relative mt-8 md:mt-0">
            <img src={sofaImg} alt="Sofa" className="w-[400px] md:w-[500px]" />
          </div>
        </div>
      </section>

      <section className="py-16 px-20">
        <div className="container mx-auto text-center px-16">
          <h2 className="text-3xl font-bold mb-2">Our Blogs</h2>
          <p className="text-gray-400 mb-10 text-sm">
            Find A Bright Ideal To Suit Your Taste With Our Great Section
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white rounded-xl overflow-hidden">
                <img src={chairImg} alt="Chair" className="w-full" />
                <div className="flex items-start justify-start gap-3 mt-4 text-gray-500 text-sm">
                  <div className="flex items-start gap-1">
                    <FaUser /> Admin
                  </div>
                  <div className="flex items-start gap-1">
                    <FaCalendarAlt /> July 08, 2025
                  </div>
                </div>
                <p className="mt-3 text-start font-medium mb-4">
                  Going All-In With Millennial Design
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
