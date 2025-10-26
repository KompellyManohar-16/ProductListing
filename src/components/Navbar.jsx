import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-2xl font-semibold text-indigo-600">
              ProductList
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="text-2xl text-gray-700 hover:text-indigo-600 size"
            >
              Home
            </Link>
           <Link
              to="/"
              className="text-2xl text-gray-700 hover:text-indigo-600 size"
            >
              Cart
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
