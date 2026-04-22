import React, { useState } from "react";
import dollar from "../../assets/dollar.png";
import logo from "../../assets/logo.png";

const Navbar = ({ coin }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
            <img
              src={logo}
              alt="Cricket Logo"
              className="h-12 w-auto transition-transform duration-300 group-hover:scale-105"
            />
            <span className="text-xl font-extrabold text-gray-800 tracking-tight">
              Cricket<span className="text-purple-600">Hub</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <ul className="hidden md:flex items-center gap-6 text-sm font-semibold text-gray-600">
            <li>
              <a href="#" className="hover:text-purple-600 transition-colors duration-200">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-purple-600 transition-colors duration-200">
                Players
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-purple-600 transition-colors duration-200">
                About
              </a>
            </li>
          </ul>

          {/* Coin Display */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-gradient-to-r from-purple-50 to-yellow-50 border border-purple-200 rounded-full px-4 py-1.5 shadow-sm">
              <span className="font-bold text-gray-800 text-sm">{coin}</span>
              <span className="text-gray-500 text-sm font-medium">Coins</span>
              <img src={dollar} alt="Coin" className="h-5 w-5" />
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden mt-3 pb-3 border-t border-gray-100 pt-3">
            <ul className="flex flex-col gap-3 text-sm font-semibold text-gray-600">
              <li>
                <a href="#" className="block hover:text-purple-600 transition-colors">Home</a>
              </li>
              <li>
                <a href="#" className="block hover:text-purple-600 transition-colors">Players</a>
              </li>
              <li>
                <a href="#" className="block hover:text-purple-600 transition-colors">About</a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
