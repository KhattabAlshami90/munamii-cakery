import { Link } from "react-router-dom";
import { cupcakes, weddingCakes } from "../Data/products";

const ProductList = () => {
  return (
    <div className="px-6 py-10 space-y-10">
      {/* CUPCAKES */}
      <section>
     <h2 className="text-4xl font-bold text-pink-600 mb-6 animate-fadeInUp transition duration-700 ease-in-out hover:text-pink-800">
  Cupcakes
</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {cupcakes.map((product) => (
            <Link key={product.id} to={`/products/cupcakes/${product.id}`}>
              <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition group">
                <img
                  src={product.img}
                  alt={product.title}
                  className="w-full h-48 object-cover rounded group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="mt-2 text-lg font-semibold text-pink-700 group-hover:underline">
                  {product.title}
                </h3>
                <p className="text-gray-600">{product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* WEDDING CAKES */}
      <section>
  <h2 className="text-4xl font-bold text-pink-600 mb-6 animate-fadeInUp transition duration-700 ease-in-out hover:text-pink-800">
  Wedding Cakes
</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {weddingCakes.map((product) => (
            <Link key={product.id} to={`/products/weddingCakes/${product.id}`}>
              <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition group">
                <img
                  src={product.img}
                  alt={product.title}
                  className="w-full h-48 object-cover rounded group-hover:scale-105 transition-transform duration-300"
                />
                <h3 className="mt-2 text-lg font-semibold text-pink-700 group-hover:underline">
                  {product.title}
                </h3>
                <p className="text-gray-600">{product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductList;
