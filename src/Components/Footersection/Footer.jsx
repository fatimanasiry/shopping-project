import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#4B8B8C] text-white py-16 ">
      <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h2 className="text-lg font-bold">DomizO</h2>
          <p className="text-sm mt-2">
            Modern furniture for modern living - designed with comfort crafted
            care
          </p>
          <div className="flex space-x-4 mt-4 text-xl">
            <a href="#">
              <FaFacebookF />
            </a>
            <a href="#">
              <FaInstagram />
            </a>
            <a href="#">
              <FaTwitter />
            </a>
            <a href="#">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Domizo</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Product</a>
            </li>
            <li>
              <a href="#">Discover</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Support</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#">Cart</a>
            </li>
            <li>
              <a href="#">Login</a>
            </li>
            <li>
              <a href="#">Condition</a>
            </li>
            <li>
              <a href="#">Pricey</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Categories</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#">All Furniture</a>
            </li>
            <li>
              <a href="#">Furniture</a>
            </li>
            <li>
              <a href="#">Wallpaper</a>
            </li>
            <li>
              <a href="#">Addition</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white mt-10 pt-4 text-center text-xs">
        2025 Domizo All Rights Reserved
      </div>
    </footer>
  );
}
