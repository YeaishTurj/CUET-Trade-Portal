import React from "react";
import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { IoMdMail } from "react-icons/io";

function Footer() {
  return (
    <footer className="bg-white text-gray-700 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold text-blue-700 mb-4">
            CONTACT INFO
          </h4>
          <p className="flex items-center mb-2">
            <FaMapMarkerAlt className="mr-2 text-orange-500" />
            CUET Campus, Raozan, Chattogram
          </p>
          <p className="flex items-center mb-2">
            <IoMdMail className="mr-2 text-orange-500" />
            support@cuet.ac.bd
          </p>
          <p className="flex items-center">
            <FaPhoneAlt className="mr-2 text-orange-500" />
            +880 31-714946
          </p>
        </div>

        {/* Marketplace Links */}
        <div>
          <h4 className="text-lg font-semibold text-blue-700 mb-4">
            MARKETPLACE
          </h4>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-orange-500">
                Home
              </Link>
            </li>
            <li>
              <Link to="/new-arrivals" className="hover:text-orange-500">
                New Arrivals
              </Link>
            </li>
            <li>
              <Link to="/pre-owned-products" className="hover:text-orange-500">
                Pre-Owned Deals
              </Link>
            </li>
            <li>
              <Link to="/become-seller" className="hover:text-orange-500">
                Become a Seller
              </Link>
            </li>
          </ul>
        </div>

        {/* Account Links */}
        <div>
          <h4 className="text-lg font-semibold text-blue-700 mb-4">
            ACCOUNT
          </h4>
          <ul className="space-y-2">
            <li>
              <Link to="/dashboard" className="hover:text-orange-500">
                Dashboard
              </Link>
            </li>
            <li>
              <Link to="/dashboard/profile" className="hover:text-orange-500">
                My Profile
              </Link>
            </li>
            <li>
              <Link to="/orders" className="hover:text-orange-500">
                My Orders
              </Link>
            </li>
            <li>
              <Link to="/dashboard/bids" className="hover:text-orange-500">
                My Bids
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h4 className="text-lg font-semibold text-blue-700 mb-4">
            FOLLOW US
          </h4>
          <div className="flex space-x-4">
            <a
              href="https://www.cuet.ac.bd"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="hover:text-orange-500 transition-colors"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.cuet.ac.bd"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="hover:text-orange-500 transition-colors"
            >
              <FaTwitter />
            </a>
            <a
              href="https://www.cuet.ac.bd"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="hover:text-orange-500 transition-colors"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.cuet.ac.bd"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hover:text-orange-500 transition-colors"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} CUET Trade Portal. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
