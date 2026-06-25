import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black text-white pt-20">

      {/* Top Section */}

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">

          {/* Logo */}

          <div>
            <h2 className="text-4xl font-bold text-orange-500">
              RK Food
            </h2>

            <p className="text-gray-400 mt-6 leading-8">
              Delivering happiness through delicious food,
              premium quality ingredients and fast service.
            </p>

            <div className="flex gap-4 mt-8">

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 transition"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 transition"
              >
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-2xl font-semibold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-400">
              <li>
                <Link to="/" className="hover:text-orange-500 transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-orange-500 transition">
                  About
                </Link>
              </li>

              <li>
                <Link to="/menu" className="hover:text-orange-500 transition">
                  Menu
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-orange-500 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}

          <div>

            <h3 className="text-2xl font-semibold mb-6">
              Categories
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>Veg Food</li>
              <li>Non Veg</li>
              <li>Fast Food</li>
              <li>Drinks</li>
              <li>Desserts</li>

            </ul>
          </div>

          {/* Contact */}

          <div>

            <h3 className="text-2xl font-semibold mb-6">
              Contact Us
            </h3>

            <div className="space-y-5 text-gray-400">

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-orange-500" />
                <span>Pune, Maharashtra</span>
              </div>

              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-orange-500" />
                <span>+91 9876543210</span>
              </div>

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-orange-500" />
                <span>info@rkfood.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-20 bg-white/5 border border-white/10 rounded-[35px] p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>

            <h3 className="text-3xl font-bold">
              Subscribe Our Newsletter
            </h3>

            <p className="text-gray-400 mt-2">
              Get updates about new dishes and exclusive offers.
            </p>

          </div>

          <div className="flex w-full lg:w-auto">

            <input
              type="email"
              placeholder="Enter your email"
              className="bg-white text-black px-6 py-4 rounded-l-full w-full lg:w-80 outline-none"
            />

            <button className="bg-orange-500 hover:bg-orange-600 px-8 rounded-r-full font-semibold transition">
              Subscribe
            </button>

          </div>
        </div>
      </div>

      {/* Bottom */}

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-500">
            © 2026 RK Food. All Rights Reserved.
          </p>

          <div className="flex gap-6 text-gray-500 mt-4 md:mt-0">

            <Link to="/privacy" className="hover:text-orange-500">
              Privacy Policy
            </Link>

            <Link to="/terms" className="hover:text-orange-500">
              Terms & Conditions
            </Link>

          </div>
        </div>
      </div>
    </footer>
  );
}
export default Footer;