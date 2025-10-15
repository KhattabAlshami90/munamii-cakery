import React from 'react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cartItems, addToCart, decreaseQuantity, removeFromCart } = useCart();

  const totalPrice = cartItems.reduce((total, item) => {
    const priceNumber = parseFloat(item.price.replace(/[^0-9.-]+/g, ""));
    return total + priceNumber * item.quantity;
  }, 0);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-4xl font-extrabold mb-8 text-pink-700 text-center">Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="text-gray-500 text-center text-lg mt-12">
          Your cart is empty. Start adding some delicious treats! 🍰
        </p>
      ) : (
        <>
          <ul className="space-y-6">
            {cartItems.map(item => (
              <li
                key={item.id}
                className="flex flex-col md:flex-row items-center justify-between p-6 border border-pink-200 rounded-2xl shadow-md hover:shadow-lg transition"
              >
                <div className="flex items-center gap-6 mb-4 md:mb-0">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-28 h-28 object-cover rounded-xl shadow-sm"
                  />
                  <div>
                    <h3 className="text-2xl font-semibold text-pink-700">{item.title}</h3>
                    <p className="text-pink-600 font-medium text-lg">{item.price}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    aria-label={`Decrease quantity of ${item.title}`}
                    className="px-4 py-2 bg-pink-100 text-pink-700 rounded-lg hover:bg-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400 transition transform active:scale-95"
                  >
                    −
                  </button>

                  <span className="text-xl font-semibold w-10 text-center">{item.quantity}</span>

                  <button
                    onClick={() => addToCart(item)}
                    aria-label={`Increase quantity of ${item.title}`}
                    className="px-4 py-2 bg-pink-100 text-pink-700 rounded-lg hover:bg-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400 transition transform active:scale-95"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Remove ${item.title} from cart`}
                  className="mt-4 md:mt-0 px-5 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 transition transform active:scale-95"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-12 text-right font-extrabold text-3xl text-pink-700">
            Total: {totalPrice.toFixed(2)} SEK
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
