import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebook, FaPinterest } from 'react-icons/fa';

export default function Footer() {
  return (
    <>
      <footer className="footer p-10 bg-green-50 text-base-content">
        <nav>
          <h6 className="footer-title text-green-700 text-lg">GreenNest</h6>
          <p className="text-gray-600 max-w-xs">
            Ensuring a greener and healthier living space through nature-inspired living.
          </p>
        </nav>

        <nav>
          <h6 className="footer-title text-green-700 text-lg">Quick Links</h6>
          <Link to="/about" className="link link-hover hover:text-green-600">About Us</Link>
          <Link to="/contact" className="link link-hover hover:text-green-600">Contact</Link>
          <Link to="/privacy" className="link link-hover hover:text-green-600">Privacy Policy</Link>
        </nav>

        <nav>
          <h6 className="footer-title text-green-700 text-lg">Social</h6>
          <div className="flex gap-4 text-2xl text-green-600">
            <a href="#"><FaInstagram className="hover:text-pink-500 transition-colors" /></a>
            <a href="#"><FaFacebook className="hover:text-blue-600 transition-colors" /></a>
            <a href="#"><FaPinterest className="hover:text-red-600 transition-colors" /></a>
          </div>
        </nav>
      </footer>

      <footer className="footer footer-center p-4 bg-green-100 text-gray-600">
        <aside>
          <p>© 2025 <span className="text-green-700 font-semibold">GreenNest</span>. All rights reserved.</p>
        </aside>
      </footer>
    </>
  );
}
