import React, { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  function handleChange(e) {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Här kan du koppla till backend eller mailtjänst
    setStatus("Tack för ditt meddelande! Vi återkommer snart.");
    setFormData({ name: "", email: "", message: "" });
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4 bg-pink-50 p-6 rounded shadow">
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
        placeholder="Your name"
        className="w-full p-3 border border-pink-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-400"
      />
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        required
        placeholder="Your email"
        className="w-full p-3 border border-pink-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-400"
      />
      <textarea
        name="message"
        value={formData.message}
        onChange={handleChange}
        required
        placeholder="Your message"
        rows={5}
        className="w-full p-3 border border-pink-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-400"
      />
      <button
        type="submit"
        className="w-full bg-pink-600 text-white py-3 rounded hover:bg-pink-700 transition"
      >
        Send Message
      </button>
      {status && <p className="mt-2 text-green-600">{status}</p>}
    </form>
  );
}
