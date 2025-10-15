import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500); // Återställ efter 1.5 sekunder
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 hover:scale-105 transition relative">
      <img
        src={product.img}
        alt={product.title}
        className="w-full h-48 object-cover rounded-xl"
      />
      <h2 className="text-xl font-bold mt-3 text-gray-800">{product.title}</h2>
      <p className="text-pink-600 text-lg font-semibold mt-1">{product.price}</p>
      <button
        onClick={handleAddToCart}
        disabled={added}
        className={`mt-4 w-full py-2 rounded-lg transition 
          ${added ? 'bg-green-500 text-white cursor-default' : 'bg-pink-600 text-white hover:bg-pink-700 cursor-pointer'}`}
      >
        {added ? 'Added ✔️' : 'Add to Cart'}
      </button>
    </div>
  );
}
