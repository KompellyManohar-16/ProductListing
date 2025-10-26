import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          {/* future pages like /about, /product/:id can be added here */}
        </Routes>
      </main>

      <footer className="bg-white border-t py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} ProductList
      </footer>
    </div>
  );
}
