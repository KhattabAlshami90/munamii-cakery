import React, { createContext, useState, useContext } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Lägg till produkt eller öka kvantitet om redan finns
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find(item => item.id === product.id);
      if (existing) {
        // Öka quantity
        return prevItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        // Lägg till ny produkt med quantity 1
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  // Minska kvantitet eller ta bort om kvantitet = 1
  const decreaseQuantity = (id) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find(item => item.id === id);
      if (!existing) return prevItems;
      if (existing.quantity === 1) {
        // Ta bort produkt
        return prevItems.filter(item => item.id !== id);
      } else {
        // Minska quantity med 1
        return prevItems.map(item =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
    });
  };

  // Ta bort helt från korgen (om du vill behålla)
  const removeFromCart = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, decreaseQuantity, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
