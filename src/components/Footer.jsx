'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-maroon text-white mt-20">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-maroon to-maroon/80 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl font-display mb-2">Join Our Community</h3>
              <p className="text-peach/80">
                Get exclusive offers and latest collections
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-4 py-3 rounded-l text-gray-800 flex-1 md:flex-none focus:outline-none"
                required
              />
              <button
                type="submit"
                className="bg-gold text-maroon px-6 py-3 rounded-r font-semibold hover:bg-peach transition-colors"
              >
                Subscribe
              </button>
            </form>
            {subscribed && (
              <div className="text-gold animate-fade-in">
                ✓ Thank you for subscribing!
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h4 className="text-2xl font-display text-gold mb-4">Vastrika</h4>
            <p className="text-peach/90 text-sm mb-4">
              Celebrating ethnic elegance through premium handcrafted fashion for every occasion.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:text-peach transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.015-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.322a1.44 1.44 0 110-2.88 1.44 1.44 0 010 2.88z" />
                </svg>
              </a>
              <a
                href="https://whatsapp.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:text-peach transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-3.055 2.282-3.693 6.646-1.411 9.7 1.895 2.663 5.631 3.652 8.61 2.413l.601-.288a.48.48 0 00.123-.606l-.883-1.378a.484.484 0 00-.606-.083l-.122.06c-1.045.52-2.423.994-3.708.291-1.257-.662-2.298-2.048-2.464-3.38-.27-2.214.979-4.290 3.182-4.290 1.502 0 2.89.77 3.637 2.037.532.987.974 2.22 1.2 3.474.4 2.650-1.423 5.195-4.015 5.868-.71.18-1.432.18-2.134-.018a9.87 9.87 0 01-1.410-.423" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-lg font-semibold text-gold mb-4">Quick Links</h5>
            <ul className="space-y-2 text-peach/90">
              <li>
                <Link href="/products" className="hover:text-gold transition-colors">
                  Shop Now
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  Track Order
                </a>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h5 className="text-lg font-semibold text-gold mb-4">Information</h5>
            <ul className="space-y-2 text-peach/90 text-sm">
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  Shipping Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  Return Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="text-lg font-semibold text-gold mb-4">Contact Us</h5>
            <ul className="space-y-3 text-peach/90 text-sm">
              <li className="flex items-start">
                <span className="mr-2">📍</span>
                <span>Pune, Maharashtra, India</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">📧</span>
                <a href="mailto:hello@vastrika.com" className="hover:text-gold">
                  hello@vastrika.com
                </a>
              </li>
              <li className="flex items-start">
                <span className="mr-2">📱</span>
                <a href="tel:+919876543210" className="hover:text-gold">
                  +91 98765 43210
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-peach/20 pt-8">
          <p className="text-center text-peach/80 text-sm">
            © 2024 Vastrika Boutique. All rights reserved. | Crafted with 💕 for ethnic elegance
          </p>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-green-500 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all animate-bounce-soft"
        title="Chat with us on WhatsApp"
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-3.055 2.282-3.693 6.646-1.411 9.7 1.895 2.663 5.631 3.652 8.61 2.413l.601-.288a.48.48 0 00.123-.606l-.883-1.378a.484.484 0 00-.606-.083l-.122.06c-1.045.52-2.423.994-3.708.291-1.257-.662-2.298-2.048-2.464-3.38-.27-2.214.979-4.290 3.182-4.290 1.502 0 2.89.77 3.637 2.037.532.987.974 2.22 1.2 3.474.4 2.650-1.423 5.195-4.015 5.868-.71.18-1.432.18-2.134-.018a9.87 9.87 0 01-1.410-.423" />
        </svg>
      </a>
    </footer>
  );
}
