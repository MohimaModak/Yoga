import React, { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#080835] text-white fixed w-full top-0 z-50 shadow-lg">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <a href="/" className="text-2xl font-bold tracking-wide">
          YogaLife
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-12 font-medium">
          <li>
            <a href="/" className="hover:text-[#f59425] transition-colors">
              Home
            </a>
          </li>
          <li>
            <a href="/about" className="hover:text-[#f59425] transition-colors">
              About
            </a>
          </li>
          <li>
            <a href="/pricing" className="hover:text-[#f59425] transition-colors">
              Pricing
            </a>
          </li>
          <li>
            <a href="/contact" className="hover:text-[#f59425] transition-colors">
              Contact
            </a>
          </li>

          {/* Dropdown */}
          <li className="relative group">
            <button className="hover:text-[#f59425] transition-colors">
              More ▼
            </button>
            <ul className="absolute left-0 mt-2 w-44 bg-white text-black rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <li>
                <a
                  href="/blog"
                  className="block px-4 py-2 hover:bg-gray-200 rounded-t-lg"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="/testimonials"
                  className="block px-4 py-2 hover:bg-gray-200"
                >
                  Testimonials
                </a>
              </li>
              <li>
                <a
                  href="/faq"
                  className="block px-4 py-2 hover:bg-gray-200 rounded-b-lg"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </li>
        </ul>

        {/* CTA Button */}
        <a
          href="/join"
          className="hidden md:inline-block bg-[#f78f19] text-black px-5 py-2 rounded-lg font-semibold hover:bg-[#ff9f33] transition"
        >
          Purchase Now
        </a>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden bg-[#010157] text-white flex flex-col items-center space-y-4 py-6 font-medium">
          <li>
            <a href="/" className="hover:text-[#f59425]">
              Home
            </a>
          </li>
          <li>
            <a href="/about" className="hover:text-[#f59425]">
              About
            </a>
          </li>
          <li>
            <a href="/classes" className="hover:text-[#f59425]">
              Classes
            </a>
          </li>
          <li>
            <a href="/pricing" className="hover:text-[#f59425]">
              Pricing
            </a>
          </li>
          <li>
            <a href="/contact" className="hover:text-[#f59425]">
              Contact
            </a>
          </li>
          <li>
            <a
              href="/join"
              className="bg-[#f59425] text-black px-5 py-2 rounded-lg font-semibold hover:bg-[#ff9f33] transition"
            >
              Purchase Now
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
}
