import React from "react";
import Link from "next/link";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-amber-400 mb-4">
              FreshCart
            </h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Your one-stop destination for all your shopping needs. Quality
              products, unbeatable prices, and exceptional service.
            </p>
            <div className="flex space-x-4">
              <Link
              target="blank"
                href="https://www.facebook.com"
                className="text-gray-400 hover:text-amber-400 transition-colors"
              >
                <FaFacebook className="w-5 h-5" />
              </Link>
              <Link
               target="blank"
                href="https://www.twitter.com"
                className="text-gray-400 hover:text-amber-400 transition-colors"
              >
                <FaTwitter className="w-5 h-5" />
              </Link>
              <Link
               target="blank"
                href="https://www.instagram.com"
                className="text-gray-400 hover:text-amber-400 transition-colors"
              >
                <FaInstagram className="w-5 h-5" />
              </Link>
              <Link
               target="blank"
                href="https://www.linkedin.com"
                className="text-gray-400 hover:text-amber-400 transition-colors"
              >
                <FaLinkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-300 hover:text-amber-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/Product"
                  className="text-gray-300 hover:text-amber-400 transition-colors"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/Categories"
                  className="text-gray-300 hover:text-amber-400 transition-colors"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  href="/Brands"
                  className="text-gray-300 hover:text-amber-400 transition-colors"
                >
                  Brands
                </Link>
              </li>
              <li>
                <Link
                  href="/Cart"
                  className="text-gray-300 hover:text-amber-400 transition-colors"
                >
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">
              Customer Service
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/contact"
                  className="text-gray-300 hover:text-amber-400 transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/shipping"
                  className="text-gray-300 hover:text-amber-400 transition-colors"
                >
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link
                  href="/returns"
                  className="text-gray-300 hover:text-amber-400 transition-colors"
                >
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-gray-300 hover:text-amber-400 transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/size-guide"
                  className="text-gray-300 hover:text-amber-400 transition-colors"
                >
                  Size Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">
              Contact Info
            </h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <FaMapMarkerAlt className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  123 Shopping Street, Cairo, Egypt
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <FaPhone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">+20 123 456 7890</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  support@freshcart.com
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2024 FreshCart. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link
                href="/privacy"
                className="text-gray-400 hover:text-amber-400 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-gray-400 hover:text-amber-400 transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="/cookies"
                className="text-gray-400 hover:text-amber-400 transition-colors"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
