'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      formData.name &&
      formData.email &&
      formData.subject &&
      formData.message
    ) {
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-gradient-to-r from-maroon to-maroon/80 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-5xl mb-4">Get in Touch</h1>
          <p className="text-peach/90 text-lg">
            We&apos;d love to hear from you. Drop us a message!
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-section">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* Address */}
              <div className="card-premium p-6">
                <h3 className="font-display text-lg text-maroon mb-3 flex items-center gap-2">
                  <span>📍</span>Visit Us
                </h3>
                <p className="text-gray-700">
                  Vastrika Boutique, Pune
                  <br />
                  Maharashtra, India
                </p>
                <p className="text-xs text-gray-600 mt-3">
                  Open: Monday - Saturday, 10 AM - 7 PM
                </p>
              </div>

              {/* Phone */}
              <div className="card-premium p-6">
                <h3 className="font-display text-lg text-maroon mb-3 flex items-center gap-2">
                  <span>📱</span>Call Us
                </h3>
                <a
                  href="tel:+919876543210"
                  className="text-gold font-semibold hover:text-maroon transition-colors"
                >
                  +91 98765 43210
                </a>
                <p className="text-xs text-gray-600 mt-3">
                  Mon-Sat: 10 AM - 7 PM IST
                </p>
              </div>

              {/* Email */}
              <div className="card-premium p-6">
                <h3 className="font-display text-lg text-maroon mb-3 flex items-center gap-2">
                  <span>📧</span>Email Us
                </h3>
                <a
                  href="mailto:hello@vastrika.com"
                  className="text-gold font-semibold hover:text-maroon transition-colors break-all"
                >
                  hello@vastrika.com
                </a>
                <p className="text-xs text-gray-600 mt-3">
                  Response within 24 hours
                </p>
              </div>

              {/* WhatsApp */}
              <div className="card-premium p-6">
                <h3 className="font-display text-lg text-maroon mb-3 flex items-center gap-2">
                  <span>💬</span>WhatsApp Us
                </h3>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold font-semibold hover:text-maroon transition-colors"
                >
                  Chat on WhatsApp
                </a>
                <p className="text-xs text-gray-600 mt-3">
                  Instant replies to your queries
                </p>
              </div>

              {/* Social Links */}
              <div className="card-premium p-6">
                <h3 className="font-display text-lg text-maroon mb-4">
                  Follow Us
                </h3>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com/vastrika.boutique"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold hover:text-maroon text-3xl transition-colors"
                  >
                    📸
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold hover:text-maroon text-3xl transition-colors"
                  >
                    👥
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="card-premium p-8">
              <h2 className="font-display text-3xl text-maroon mb-6">
                Send Us a Message
              </h2>

              {submitted && (
                <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-4 rounded mb-6 animate-fade-in">
                  ✓ Thank you for your message! We&apos;ll get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-maroon mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-4 py-3 border border-maroon rounded focus:outline-none focus:ring-2 focus:ring-gold"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-maroon mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 border border-maroon rounded focus:outline-none focus:ring-2 focus:ring-gold"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-maroon mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 border border-maroon rounded focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-semibold text-maroon mb-2">
                    Subject *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-maroon rounded focus:outline-none focus:ring-2 focus:ring-gold"
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="Product Inquiry">Product Inquiry</option>
                    <option value="Order Issue">Order Issue</option>
                    <option value="Return Request">Return Request</option>
                    <option value="Collaboration">Collaboration</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-maroon mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more..."
                    rows="6"
                    className="w-full px-4 py-3 border border-maroon rounded focus:outline-none focus:ring-2 focus:ring-gold resize-none"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-maroon text-white py-4 rounded font-bold text-lg hover:bg-maroon/90 transition-all hover:scale-105 shadow-soft"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="py-section bg-beige">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="font-display text-4xl text-maroon mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {[
              {
                q: 'What are your shipping timelines?',
                a: 'We offer free delivery in 3-5 working days for orders above ₹499. Express delivery is available for select areas.',
              },
              {
                q: 'What is your return policy?',
                a: 'We offer hassle-free returns within 7 days of delivery. Simply contact us and we will arrange a return pickup.',
              },
              {
                q: 'Do you offer size exchanges?',
                a: 'Yes! If you need a different size, we can exchange your product free of charge within 7 days.',
              },
              {
                q: 'Are your products authentic?',
                a: 'Absolutely! All our products are 100% authentic and sourced directly from authentic manufacturers and artisans.',
              },
            ].map((faq, i) => (
              <details
                key={i}
                className="card-premium p-4 cursor-pointer group"
              >
                <summary className="font-semibold text-maroon flex justify-between items-center">
                  {faq.q}
                  <span className="ml-4 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-gray-700">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
