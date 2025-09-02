import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="fixed top-0 left-0 w-full z-50">
      <nav className="font-montserrat bg-white/80 backdrop-blur-md text-[#1f2f30] shadow-md w-full h-16 flex items-center justify-between px-6 md:px-12">
        {/* Logo */}
        <div className="w-11 h-11 rounded-lg overflow-hidden">
          <Link to="/" className="cursor-pointer" onClick={closeMenu}>
            <img
              src="/puntacana.png"
              alt="Logo"
              className="object-cover w-full h-full"
            />
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-sm">
          <li>
            <Link to="/" className="hover:underline">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:underline">
              About
            </Link>
          </li>
          <li>
            <Link to="/rent" className="hover:underline">
              Rent
            </Link>
          </li>
          <li>
            <Link to="/support" className="hover:underline">
              Support
            </Link>
          </li>
        </ul>

        {/* Rent Now Button (Desktop) */}
        <Link
          to="/rent"
          className="hidden md:block bg-teal-500 px-4 py-2 rounded-xl text-white font-montserrat font-bold transition-all duration-300 hover:bg-teal-600 shadow"
        >
          Rent Now
        </Link>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={toggleMenu}
            className="text-gray-600 focus:outline-none"
          >
            {menuOpen ? (
              // Close Icon
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              // Hamburger Icon
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-16 right-0 bg-white/80 pb-4 shadow-lg rounded-b-lg w-48">
          <ul className="flex flex-col p-4">
            <li className="py-2 font-montserrat">
              <Link to="/" className="hover:underline" onClick={closeMenu}>
                Home
              </Link>
            </li>
            <li className="py-2 font-montserrat">
              <Link to="/about" className="hover:underline" onClick={closeMenu}>
                About
              </Link>
            </li>
            <li className="py-2 font-montserrat">
              <Link to="/rent" className="hover:underline" onClick={closeMenu}>
                Rent
              </Link>
            </li>
            <li className="py-2 font-montserrat">
              <Link to="/support" className="hover:underline" onClick={closeMenu}>
                Support
              </Link>
            </li>
          </ul>
          <Link
            to="/rent"
            className="block bg-teal-500 px-4 py-2 w-fit mx-auto rounded-xl text-white font-montserrat font-semibold transition-all duration-300 hover:bg-teal-600 shadow"
            onClick={closeMenu}
          >
            Rent Now
          </Link>
        </div>
      )}
    </div>
  );
}

export default Navbar;
