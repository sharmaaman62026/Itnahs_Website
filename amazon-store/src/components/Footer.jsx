import { Link } from "react-router-dom";
import { FaShoppingBag } from "react-icons/fa";
import {
  FaFacebook,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

function Footer() {
  return (
    <footer className="bg-[#131921] text-white mt-10">
      {/* Back to Top */}
      <a
        href="#top"
        className="block text-center bg-[#232f3e] hover:bg-[#37475a] py-4 text-sm"
      >
        Back to top ↑
      </a>

      {/* Footer Links */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1 */}
        <div>
          <h3 className="font-bold text-lg mb-4">Get to Know Us</h3>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li>
              <Link to="/about" className="hover:underline">
                About Itnahs
              </Link>
            </li>
            <li>
              <Link to="/careers" className="hover:underline">
                Careers
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="font-bold text-lg mb-4">Make Shopping Easy</h3>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li>
              <Link to="/" className="hover:underline">
                Shop Products
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:underline">
                Your Cart
              </Link>
            </li>
            <li>
              <Link to="/wishlist" className="hover:underline">
                Your Wishlist
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h3 className="font-bold text-lg mb-4">Customer Service</h3>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li>
              <Link to="/contact" className="hover:underline">
                Help Center
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline">
                FAQs
              </Link>
            </li>
            <li>
              <Link to="/returns" className="hover:underline">
                Returns & Refunds
              </Link>
            </li>
            <li>
              <Link to="/tracking" className="hover:underline">
                Track Your Order
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h3 className="font-bold text-lg mb-4">Policies</h3>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li>
              <Link to="/privacy" className="hover:underline">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:underline">
                Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Brand and Social Media */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-7 flex flex-col md:flex-row justify-between items-center gap-5">
          <Link
            to="/"
            className="flex items-center gap-2 text-2xl font-bold text-white"
          >
            <FaShoppingBag className="text-yellow-400" size={26} />
            Itnahs
          </Link>

          <div className="flex gap-6 text-xl text-gray-300">
            <a
              href="https://facebook.com"
              aria-label="Facebook"
              target="_blank"
              rel="noreferrer"
            >
              <FaFacebook />
            </a>
            <a
              href="https://instagram.com"
              aria-label="Instagram"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram />
            </a>
            <a
              href="https://x.com"
              aria-label="X"
              target="_blank"
              rel="noreferrer"
            >
              <FaXTwitter />
            </a>
            <a
              href="https://youtube.com"
              aria-label="YouTube"
              target="_blank"
              rel="noreferrer"
            >
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-[#0f1720] text-center text-gray-400 text-sm py-5">
        © {new Date().getFullYear()} Itnahs. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
