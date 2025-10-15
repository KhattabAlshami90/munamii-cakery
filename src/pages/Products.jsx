// src/pages/Products.jsx
import React from 'react';
import ProductList from '../components/ProductList';
import { cupcakes, weddingCakes } from '../Data/products';

const Products = () => {
  return (
    <div className="p-4 space-y-10 max-w-6xl mx-auto">
      <section>
        <h2 className="text-2xl font-bold mb-4">Cupcakes</h2>
        <ProductList products={cupcakes} category="cupcakes" />
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Wedding Cakes</h2>
        <ProductList products={weddingCakes} category="weddingcakes" />
      </section>
    </div>
  );
};

export default Products;
