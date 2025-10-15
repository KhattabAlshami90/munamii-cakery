import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { cupcakes } from '../Data/products';

function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-20">
      {/* Välkomstsektion med bild */}
      <section className="text-center">
        <h1 className="text-5xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-red-400 animate-fadeInUp">
          Welcome to Munamii Cakery
        </h1>
        <p className="text-lg text-gray-700 mb-8 max-w-xl mx-auto animate-fadeInUp delay-200">
          Discover our delicious cupcakes and elegant wedding cakes, lovingly handcrafted to make your special moments even sweeter.
        </p>
        <Link
          to="/products"
          className="inline-block bg-pink-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-pink-700 transition transform hover:scale-105 animate-fadeInUp delay-400"
          aria-label="Go to products page"
        >
          Browse Our Products
        </Link>
        <div className="mt-16 animate-fadeInUp delay-600">
          <img
            src="/images/hero-cupcakes.jpg"
            alt="Delicious cupcakes from Munamii Cakery"
            className="mx-auto rounded-lg shadow-lg max-w-full h-auto"
          />
        </div>
      </section>

      {/* Utvalda cupcakes */}
      <section>
        <h2 className="text-3xl font-bold mb-6 text-pink-700 text-center animate-fadeInUp">
          Featured Cupcakes
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {cupcakes.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-6">
          <Link
            to="/products"
            className="text-pink-600 font-semibold hover:underline"
            aria-label="See all products"
          >
            See all products &rarr;
          </Link>
        </div>
      </section>

      {/* Kundomdömen */}
      <section className="bg-pink-50 rounded-lg p-8 shadow-md">
        <h2 className="text-3xl font-bold mb-8 text-pink-700 text-center animate-fadeInUp">
          What Our Customers Say
        </h2>
        <div className="space-y-6 max-w-4xl mx-auto">
          <blockquote className="italic text-gray-700 text-center">
            "The cupcakes from Munamii Cakery made our wedding so special! Absolutely delicious and beautiful."
            <footer className="mt-2 font-semibold text-pink-600">– Sarah L.</footer>
          </blockquote>
          <blockquote className="italic text-gray-700 text-center">
            "Amazing flavors and friendly service. Highly recommend their wedding cakes!"
            <footer className="mt-2 font-semibold text-pink-600">– Johan K.</footer>
          </blockquote>
        </div>
      </section>

      {/* Kontakt och sociala medier */}
      <section className="text-center">
        <h2 className="text-3xl font-bold mb-6 text-pink-700 animate-fadeInUp">
          Get In Touch
        </h2>
        <p className="mb-4 max-w-xl mx-auto text-gray-700">
          Have questions or want to place an order? Reach out to us via social media or email.
        </p>
        <div className="flex justify-center space-x-8 text-pink-600 text-lg font-semibold">
          <a href="mailto:munamiicakery@example.com" aria-label="Email Munamii Cakery" className="hover:text-pink-800 transition">
            Email
          </a>
          <a href="https://instagram.com/munamiicakery" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-pink-800 transition">
            Instagram
          </a>
          <a href="https://facebook.com/munamiicakery" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-pink-800 transition">
            Facebook
          </a>
        </div>
      </section>
    </div>
  );
}

export default Home;
