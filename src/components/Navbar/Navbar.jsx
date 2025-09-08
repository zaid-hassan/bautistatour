import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  // This effect adds the scroll listener
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Hide the navbar if scrolling down and past the navbar's height, but not if the mobile menu is open
      if (currentScrollY > lastScrollY && currentScrollY > 100 && !menuOpen) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      // Update the last scroll position
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Cleanup function to remove the event listener
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, menuOpen]);


  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-transform duration-300 ease-in-out ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <nav className="font-montserrat bg-white/80 backdrop-blur-md text-[#1f2f30] shadow-md w-full h-16">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-full px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="cursor-pointer" onClick={closeMenu}>
              <img
                src="/puntacana.png" // Make sure this path is correct in your public folder
                alt="Logo"
                className="h-10 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
            <li>
              <Link to="/" className="hover:text-blue-600 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-blue-600 transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link to="/tours" className="hover:text-blue-600 transition-colors">
                Tours
              </Link>
            </li>
            <li>
              <Link to="/support" className="hover:text-blue-600 transition-colors">
                Support
              </Link>
            </li>
          </ul>

          {/* Book a Tour Button (Desktop) */}
          <div className="hidden md:block">
            <Link
              to="/tours"
              className="bg-blue-600 px-5 py-2.5 rounded-lg text-white text-sm font-bold transition-all duration-300 hover:bg-blue-700 shadow-md hover:shadow-lg"
            >
              Book a Tour
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              aria-label="Toggle menu"
              className="text-gray-700 focus:outline-none p-2"
            >
              {menuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      <div
        className={`md:hidden absolute top-16 right-0 left-0 bg-white/95 backdrop-blur-md shadow-lg transition-all duration-300 ease-in-out overflow-hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col p-4 gap-2">
            <li className="py-2 font-montserrat">
                <Link to="/" className="block w-full text-center hover:bg-gray-100 p-2 rounded-md" onClick={closeMenu}>Home</Link>
            </li>
            <li className="py-2 font-montserrat">
                <Link to="/about" className="block w-full text-center hover:bg-gray-100 p-2 rounded-md" onClick={closeMenu}>About</Link>
            </li>
            <li className="py-2 font-montserrat">
                <Link to="/tours" className="block w-full text-center hover:bg-gray-100 p-2 rounded-md" onClick={closeMenu}>Tours</Link>
            </li>
            <li className="py-2 font-montserrat">
                <Link to="/support" className="block w-full text-center hover:bg-gray-100 p-2 rounded-md" onClick={closeMenu}>Support</Link>
            </li>
        </ul>
        <div className="p-4 border-t border-gray-200">
            <Link
                to="/tours"
                className="block text-center bg-blue-600 px-4 py-3 w-full mx-auto rounded-lg text-white font-montserrat font-semibold transition-all duration-300 hover:bg-blue-700 shadow"
                onClick={closeMenu}
            >
                Book a Tour
            </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;