import React from "react";

export default function About() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-12 space-y-10">
      <h1 className="text-5xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-red-400 animate-fadeInUp">
        About Munamii Cakery
      </h1>

      <div className="space-y-6 text-gray-700 text-lg">
        <p className="animate-fadeInUp delay-100">
          Founded in 2015, Munamii Cakery started as a small home bakery with a dream to bring joy through handcrafted sweets. Over the years, we have grown into a beloved boutique bakery known for quality, creativity, and warmth.
        </p>

        <p className="animate-fadeInUp delay-200">
          Our vision is to make every celebration sweeter and more memorable by delivering delicious cupcakes and elegant wedding cakes made with the finest ingredients and personal touch.
        </p>

        <p className="animate-fadeInUp delay-300">
          What sets Munamii Cakery apart is our dedication to customization — no two cakes are the same. We listen carefully to your ideas and bring them to life with artistry and flavor.
        </p>

        <p className="animate-fadeInUp delay-400">
          Behind the scenes is a passionate team of bakers, designers, and cake artists who share a love for baking and celebrations. Our founder, Anna Munamii, leads the team with a heart full of creativity and a commitment to excellence.
        </p>

        <p className="animate-fadeInUp delay-500">
          We invite you to explore our products, visit us, or get in touch to start planning your perfect cake.
        </p>
      </div>

      <div className="text-center mt-12 animate-fadeInUp delay-600">
        <a
          href="/contact"
          className="inline-block bg-pink-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-pink-700 transition transform hover:scale-105"
          aria-label="Contact Munamii Cakery"
        >
          Contact Us
        </a>
      </div>
    </section>
  );
}
