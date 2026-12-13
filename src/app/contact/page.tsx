"use client";

import { useState, type FormEvent } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In production, connect to an API or email service
  };

  return (
    <div className="bg-[#faf8f5]">
      <section className="relative py-20 bg-maroon text-white text-center">
        <h1 className="font-serif text-5xl mb-4">Contact Us</h1>
        <p className="text-xl text-cream/90">Let’s Elevate Your Guest Experience Together</p>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div>
          <h2 className="font-serif text-3xl text-maroon mb-6">Get in Touch</h2>
          <div className="space-y-6 text-gray-700">
            <div className="flex items-start gap-4">
              <span className="text-2xl">📞</span>
              <div>
                <p className="font-semibold">Phone</p>
                <a href="tel:9784297082" className="text-maroon hover:underline">9784297082</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-2xl">✉️</span>
              <div>
                <p className="font-semibold">Email</p>
                <a href="mailto:nivorahospitalityamenities@gmail.com" className="text-maroon hover:underline">nivorahospitalityamenities@gmail.com</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-2xl">📍</span>
              <div>
                <p className="font-semibold">Address</p>
                <p>Sector 4, Chitrakoot,<br />Vaishali Nagar, Jaipur,<br />Rajasthan – 302021, India</p>
              </div>
            </div>
          </div>

          <div className="mt-10 p-6 bg-white rounded-2xl border border-gold/20">
            <h3 className="font-serif text-xl text-maroon mb-2">Custom Branding Available</h3>
            <p className="text-sm text-gray-600">
              All products support single-color logo printing and full custom branding. Share your logo and requirements for a personalized quote.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gold/20">
          {submitted ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="font-serif text-2xl text-maroon mb-2">Thank You!</h3>
              <p className="text-gray-600">Your inquiry has been received. Our team will contact you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="font-serif text-2xl text-maroon mb-2">Request a Quote</h2>
              <div>
                <label className="block text-sm font-medium mb-1">Name *</label>
                <input required type="text" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-gold focus:border-transparent outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email *</label>
                <input required type="email" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-gold focus:border-transparent outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone</label>
                <input type="tel" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-gold focus:border-transparent outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Hotel / Property Name</label>
                <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-gold focus:border-transparent outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Message / Requirements *</label>
                <textarea required rows={4} className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-gold focus:border-transparent outline-none" placeholder="Tell us about the products you need, quantities, and branding requirements..." />
              </div>
              <button
                type="submit"
                className="w-full bg-maroon text-white py-3.5 rounded-full font-semibold text-lg hover:bg-maroon/90 transition-all"
              >
                Send Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
