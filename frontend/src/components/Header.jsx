import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaHamburger, FaTimes, FaChevronDown } from "react-icons/fa";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className="backdrop-blur-md bg-black/20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="text-3xl font-extrabold tracking-wider">
              <span className="text-orange-500">RK</span>
              <span className="text-white">FOOD</span>
            </Link>

            {/* Desktop Menu */}
            <ul className="hidden lg:flex items-center gap-8 text-white font-medium">
              <li>
                <Link to="/" className="hover:text-orange-400 duration-300">
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/services"
                  className="hover:text-orange-400 duration-300"
                >
                  Services
                </Link>
              </li>

              {/* Dropdown */}
              <li className="relative">
                <button
                  onClick={() => setCategoryOpen(!categoryOpen)}
                  className="flex items-center gap-2 hover:text-orange-400 duration-300"
                >
                  Categories
                  <FaChevronDown
                    size={12}
                    className={`transition-transform duration-300 ${
                      categoryOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {categoryOpen && (
                  <div className="absolute top-10 left-0 w-56 bg-white rounded-2xl shadow-2xl overflow-hidden">
                    <Link
                      to="/veg"
                      onClick={() => setCategoryOpen(false)}
                      className="block px-5 py-3 text-orange-500 hover:bg-orange-300"
                    >
                      🥗 Veg Food
                    </Link>

                    <Link
                      to="/nonveg"
                      onClick={() => setCategoryOpen(false)}
                      className="block px-5 py-3 text-orange-500 hover:bg-orange-300"
                    >
                      🍗 Non Veg
                    </Link>

                    <Link
                      to="/fastfood"
                      onClick={() => setCategoryOpen(false)}
                      className="block px-5 py-3 text-orange-500 hover:bg-orange-300"
                    >
                      🍔 Fast Food
                    </Link>

                    <Link
                      to="/drink"
                      onClick={() => setCategoryOpen(false)}
                      className="block px-5 py-3 text-orange-500 hover:bg-orange-300"
                    >
                      🥤 Drinks
                    </Link>

                    <Link
                      to="/chocolate"
                      onClick={() => setCategoryOpen(false)}
                      className="block px-5 py-3 text-orange-500 hover:bg-orange-300"
                    >
                      🍫 Chocolates
                    </Link>

                    <Link
                      to="/junkfood"
                      onClick={() => setCategoryOpen(false)}
                      className="block px-5 py-3 text-orange-500 hover:bg-orange-300"
                    >
                      🍟 Junk Food
                    </Link>
                  </div>
                )}
              </li>

              <li>
                <Link
                  to="/testimonials"
                  className="hover:text-orange-400 duration-300"
                >
                  Reviews
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-orange-400 duration-300"
                >
                  Contact
                </Link>
              </li>

              <li>
                <Link
                  to="/login"
                  className="hover:text-orange-400 duration-300"
                >
                  Login
                </Link>
              </li>

              <li>
                <Link
                  to="/register"
                  className="hover:text-orange-400 duration-300"
                >
                  Register
                </Link>
              </li>

              {/* CTA Button */}
              <Link to="/order">
                <button className="bg-orange-500 hover:bg-orange-600 px-6 py-2 rounded-full duration-300 shadow-lg">
                  Order Now
                </button>
              </Link>
            </ul>

            {/* Mobile Icon */}
            <button
              className="lg:hidden text-white text-2xl"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FaTimes /> : <FaHamburger />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden bg-black/95 backdrop-blur-md text-white">
            <div className="flex flex-col px-6 py-5 gap-5">
              <Link to="/">Home</Link>
              <Link to="/services">Services</Link>

              <details>
                <summary className="cursor-pointer">Categories</summary>

                <div className="flex flex-col mt-3 ml-4 gap-2 text-gray-300">
                  <Link to="/veg">Veg</Link>
                  <Link to="/nonveg">Non Veg</Link>
                  <Link to="/fastfood">Fast Food</Link>
                  <Link to="/drink">Drink</Link>
                  <Link to="/chocolate">Chocolate</Link>
                  <Link to="/junkfood">Junk Food</Link>
                </div>
              </details>

              <Link to="/testimonials">Reviews</Link>
              <Link to="/contact">Contact</Link>

              <button className="bg-orange-500 py-3 rounded-full">
                Order Now
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
