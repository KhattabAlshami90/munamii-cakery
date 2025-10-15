import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { cupcakes, weddingCakes } from '../Data/products';
import { CartContext } from '../context/CartContext';

const ProductDetails = () => {
  const { id, type } = useParams();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);

  useEffect(() => {
    const productList = type.toLowerCase() === 'cupcakes' ? cupcakes : weddingCakes;

    const foundProduct = productList.find(p => p.id === parseInt(id));
    setProduct(foundProduct || null);
  }, [id, type]);

  if (!product) return <div className="p-4">Produkt hittades inte.</div>;

  const handleAddToCart = () => {
    addToCart(product);
    // alert(`${product.title} added to cart!`);
  };

  return (
    <div className="max-w-xl mx-auto mt-8 p-4 bg-white rounded-lg shadow">
      <img src={product.img} alt={product.title} className="w-full h-64 object-cover rounded" />
      <h2 className="mt-4 text-2xl font-bold">{product.title}</h2>
      <p className="text-gray-700 text-lg mt-2">{product.price}</p>
      <button
        onClick={handleAddToCart}
        className="mt-4 px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 transition"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductDetails;
