import React from "react";
import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <section>
      <h1 className="text-4xl font-bold mb-6 text-pink-700">Contact Us</h1>
      <p className="text-lg mb-6">
        Have questions or want to place an order? Reach out to us!
      </p>
      <ContactForm />
    </section>
  );
}
