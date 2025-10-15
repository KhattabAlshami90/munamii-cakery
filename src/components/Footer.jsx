import React from 'react';
import { FaInstagram, FaFacebookF, FaEnvelope } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-pink-600 text-white py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <p className="mb-4 md:mb-0 text-center md:text-left text-sm md:text-base">
          &copy; {new Date().getFullYear()} Munamii Cakery. All rights reserved.
        </p>
        <div className="flex space-x-6">
          <a
            href="https://instagram.com/munamiicakery"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex items-center space-x-2 hover:text-pink-300 transition-colors duration-300"
          >
            <FaInstagram className="w-5 h-5" />
            <span className="hidden md:inline">Instagram</span>
          </a>
          <a
            href="https://facebook.com/munamiicakery"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="flex items-center space-x-2 hover:text-pink-300 transition-colors duration-300"
          >
            <FaFacebookF className="w-5 h-5" />
            <span className="hidden md:inline">Facebook</span>
          </a>
          <a
            href="mailto:munamiicakery@example.com"
            aria-label="Email"
            className="flex items-center space-x-2 hover:text-pink-300 transition-colors duration-300"
          >
            <FaEnvelope className="w-5 h-5" />
            <span className="hidden md:inline">Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
