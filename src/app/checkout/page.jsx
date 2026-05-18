'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCartStore } from '@/lib/store';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const router = useRouter();
  const cartItems = useCartStore((state) => state.cartItems);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const clearCart = useCartStore((state) => state.clearCart);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: 'Maharashtra',
    pincode: '',
    paymentMethod: 'card',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.phone ||
      !formData.address ||
      !formData.city ||
      !formData.pincode
    ) {
      alert('Please fill all fields');
      return;
    }
    setOrderPlaced(true);
  };

  const totalAmount = getTotalPrice();
  const shippingCost = totalAmount > 499 ? 0 : 99;
  const finalAmount = totalAmount + shippingCost;

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4 animate-bounce-soft">✓</div>
          <h1 className="font-display text-4xl text-maroon mb-4">
            Order Placed Successfully!
          </h1>
          <p className="text-gray-700 mb-6">
            Thank you for shopping with Vastrika Boutique. Your order will be
            delivered within 3-5 working days.
          </p>
          <div className="bg-beige p-4 rounded mb-6 text-left">
            <p className="text-sm text-gray-600 mb-2">
              <strong>Order ID:</strong> VB{Math.floor(Math.random() * 1000000)}
            </p>
            <p className="text-sm text-gray-600 mb-2">
              <strong>Total Amount:</strong> ₹{finalAmount.toLocaleString()}
            </p>
            <p className="text-sm text-gray-600">
              <strong>Confirmation sent to:</strong> {formData.email}
            </p>
          </div>
          <div className="space-y-3">
            <p className="text-sm text-gray-600">
              You will receive shipping updates via WhatsApp and Email
            </p>
            <button
              onClick={() => {
                clearCart();
                router.push('/');
              }}
              className="block w-full bg-maroon text-white py-3 rounded font-bold hover:bg-maroon/90 transition-all"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-cream">
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h1 className="font-display text-4xl text-maroon mb-4">
            Your cart is empty
          </h1>
          <Link
            href="/products"
            className="inline-block bg-maroon text-white px-8 py-4 rounded font-semibold hover:bg-maroon/90 transition-all"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-maroon text-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="font-display text-4xl">Checkout</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handlePlaceOrder} className="space-y-8">
              {/* Shipping Information */}
              <div className="card-premium p-6">
                <h2 className="font-display text-2xl text-maroon mb-6">
                  Shipping Information
                </h2>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="px-4 py-3 border border-maroon rounded focus:outline-none focus:ring-2 focus:ring-gold"
                    required
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="px-4 py-3 border border-maroon rounded focus:outline-none focus:ring-2 focus:ring-gold"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className="px-4 py-3 border border-maroon rounded focus:outline-none focus:ring-2 focus:ring-gold"
                    required
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="px-4 py-3 border border-maroon rounded focus:outline-none focus:ring-2 focus:ring-gold"
                    required
                  />
                </div>
                <input
                  type="text"
                  name="address"
                  placeholder="Street Address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-maroon rounded mb-4 focus:outline-none focus:ring-2 focus:ring-gold"
                  required
                />
                <div className="grid grid-cols-3 gap-4">
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                    className="px-4 py-3 border border-maroon rounded focus:outline-none focus:ring-2 focus:ring-gold"
                    required
                  />
                  <select
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className="px-4 py-3 border border-maroon rounded focus:outline-none focus:ring-2 focus:ring-gold"
                  >
                    <option>Maharashtra</option>
                    <option>Delhi</option>
                    <option>Karnataka</option>
                    <option>Tamil Nadu</option>
                    <option>Other</option>
                  </select>
                  <input
                    type="text"
                    name="pincode"
                    placeholder="Pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    className="px-4 py-3 border border-maroon rounded focus:outline-none focus:ring-2 focus:ring-gold"
                    required
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div className="card-premium p-6">
                <h2 className="font-display text-2xl text-maroon mb-6">
                  Payment Method
                </h2>
                <div className="space-y-3">
                  {[
                    { id: 'card', label: '💳 Credit/Debit Card', desc: 'Visa, Mastercard, AmEx' },
                    { id: 'upi', label: '📱 UPI', desc: 'Google Pay, PhonePe, Paytm' },
                    { id: 'netbanking', label: '🏦 Net Banking', desc: 'All major banks' },
                    { id: 'wallet', label: '💰 Digital Wallet', desc: 'PayPal, Apple Pay' },
                  ].map((method) => (
                    <label
                      key={method.id}
                      className={`flex items-center p-4 border-2 rounded cursor-pointer transition-all ${
                        formData.paymentMethod === method.id
                          ? 'border-maroon bg-beige'
                          : 'border-gray-300 hover:border-maroon'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={formData.paymentMethod === method.id}
                        onChange={handleChange}
                        className="w-4 h-4"
                      />
                      <div className="ml-3">
                        <div className="font-semibold text-maroon">
                          {method.label}
                        </div>
                        <div className="text-sm text-gray-600">{method.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Place Order Button */}
              <button
                type="submit"
                className="w-full bg-maroon text-white py-4 rounded font-bold text-lg hover:bg-maroon/90 transition-all hover:scale-105 shadow-soft"
              >
                Place Order
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card-premium p-6 sticky top-24">
              <h2 className="font-display text-xl text-maroon mb-6">
                Order Summary
              </h2>

              {/* Cart Items */}
              <div className="mb-6 pb-6 border-b border-beige max-h-96 overflow-y-auto">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-start mb-4 text-sm">
                    <div>
                      <p className="font-semibold text-maroon">{item.name}</p>
                      <p className="text-xs text-gray-600">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="font-bold text-maroon">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6 pb-6 border-b border-beige text-sm">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{totalAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>
                    Shipping{' '}
                    {shippingCost === 0 && (
                      <span className="text-green-600">(Free)</span>
                    )}
                  </span>
                  <span>
                    {shippingCost === 0 ? '✓ Free' : `₹${shippingCost}`}
                  </span>
                </div>
              </div>

              {/* Total */}
              <div className="mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-maroon">Total Amount</span>
                  <span className="text-3xl font-bold text-maroon">
                    ₹{finalAmount.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="space-y-2 pt-4 border-t border-beige">
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <span>✓</span>
                  <span>100% Secure Payment</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <span>✓</span>
                  <span>7 Days Returns</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <span>✓</span>
                  <span>Free Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
