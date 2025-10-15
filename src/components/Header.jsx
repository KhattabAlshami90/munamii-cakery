import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Header = () => {
  const { cartItems } = useContext(CartContext);
  const totalItems = cartItems.length;

  const [animateCart, setAnimateCart] = useState(false);

  useEffect(() => {
    if (totalItems > 0) {
      setAnimateCart(true);
      const timer = setTimeout(() => setAnimateCart(false), 300);
      return () => clearTimeout(timer);
    }
  }, [totalItems]);

  const navLinkClass = `relative text-lg font-semibold text-gray-700 hover:text-pink-600 transition-all duration-300 
                        after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-pink-500 
                        after:left-0 after:-bottom-1 hover:after:w-full after:transition-all after:duration-300`;

  return (
    <header className="sticky top-0 z-50 flex justify-between items-center px-6 py-4 bg-pink-100/90 backdrop-blur-md shadow-lg border-b border-pink-200">
      <h1 className="text-3xl font-extrabold text-pink-700 tracking-wide drop-shadow-sm animate-fade-in">
        Munamii Cakery
      </h1>

      <nav className="space-x-6 flex items-center">
        <Link to="/" className={navLinkClass}>Home</Link>
        <Link to="/about" className={navLinkClass}>About</Link>
        <Link to="/products" className={navLinkClass}>Products</Link>
        <Link to="/contact" className={navLinkClass}>Contact</Link>

        <Link
          to="/cart"
          className={`relative ml-2 text-3xl transition-transform duration-300 ease-in-out hover:scale-110 ${
            animateCart ? 'scale-125' : ''
          }`}
        >
          🛒
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white rounded-full px-2 text-sm animate-bounce">
              {totalItems}
            </span>
          )}
        </Link>
      </nav>
    </header>
  );
};

export default Header;
