'use client';

import Link from 'next/link';
import { useCartStore } from '@/lib/store';
import { useState } from 'react';

export default function CartPage() {
  const cartItems = useCartStore((state) => state.cartItems);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const totalPrice = getTotalPrice();
  const discountAmount = (totalPrice * discount) / 100;
  const finalPrice = totalPrice - discountAmount;
  const shippingCost = finalPrice > 499 ? 0 : 99;

  const handleApplyPromo = () => {
    if (promoCode === 'VASTRIKA10') {
      setDiscount(10);
      setPromoCode('');
    } else if (promoCode === 'WELCOME20') {
      setDiscount(20);
      setPromoCode('');
    } else {
      alert('Invalid promo code');
      setPromoCode('');
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-maroon text-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="font-display text-4xl">Shopping Cart</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {cartItems.length === 0 ? (
          <div className="text-center py-16">
            <svg
              className="w-24 h-24 mx-auto text-maroon/20 mb-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            <h2 className="font-display text-3xl text-maroon mb-4">
              Your cart is empty
            </h2>
            <p className="text-gray-600 mb-8">
              Explore our beautiful collection and add your favorite items
            </p>
            <Link
              href="/products"
              className="inline-block bg-maroon text-white px-8 py-4 rounded font-semibold hover:bg-maroon/90 transition-all hover:scale-105"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="card-premium p-6 mb-6">
                <h2 className="font-semibold text-maroon mb-6">
                  Cart Items ({cartItems.length})
                </h2>
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 pb-6 border-b border-beige last:border-b-0"
                    >
                      {/* Product Image */}
                      <div className="w-24 h-24 flex-shrink-0 bg-beige rounded overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1">
                        <Link
                          href={`/product/${item.id}`}
                          className="font-semibold text-maroon hover:text-gold transition-colors"
                        >
                          {item.name}
                        </Link>
                        <p className="text-sm text-gray-600 mt-1">
                          {item.selectedColor} • {item.selectedSize}
                        </p>
                        <p className="font-bold text-maroon mt-2">
                          ₹{item.price.toLocaleString()}
                        </p>
                      </div>

                      {/* Quantity & Remove */}
                      <div className="flex flex-col items-end justify-between">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-700 text-sm font-semibold"
                        >
                          Remove
                        </button>

                        <div className="flex items-center gap-2 border border-maroon rounded">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="px-2 py-1 text-maroon hover:bg-beige"
                          >
                            −
                          </button>
                          <span className="px-3 font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="px-2 py-1 text-maroon hover:bg-beige"
                          >
                            +
                          </button>
                        </div>

                        <p className="font-bold text-maroon text-right">
                          ₹{(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Continue Shopping */}
              <Link
                href="/products"
                className="text-gold font-semibold hover:text-maroon transition-colors"
              >
                ← Continue Shopping
              </Link>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="card-premium p-6 sticky top-24">
                <h2 className="font-display text-xl text-maroon mb-6">
                  Order Summary
                </h2>

                {/* Promo Code */}
                <div className="mb-6 pb-6 border-b border-beige">
                  <label className="block text-sm font-semibold text-maroon mb-2">
                    Promo Code
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      className="flex-1 px-3 py-2 border border-maroon rounded text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                    />
                    <button
                      onClick={handleApplyPromo}
                      className="bg-maroon text-white px-4 py-2 rounded text-sm font-semibold hover:bg-maroon/90 transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  <p className="text-xs text-gray-600 mt-2">
                    Try: VASTRIKA10 or WELCOME20
                  </p>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6 pb-6 border-b border-beige">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>₹{totalPrice.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Discount ({discount}%)</span>
                      <span>-₹{discountAmount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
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
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-maroon">Total Amount</span>
                    <span className="text-2xl font-bold text-maroon">
                      ₹{(finalPrice + shippingCost).toLocaleString()}
                    </span>
                  </div>
                  {shippingCost > 0 && (
                    <p className="text-xs text-green-600">
                      Free delivery on orders above ₹499
                    </p>
                  )}
                </div>

                {/* Checkout Button */}
                <Link
                  href="/checkout"
                  className="block w-full bg-maroon text-white py-4 rounded font-bold text-center hover:bg-maroon/90 transition-all hover:scale-105 shadow-soft mb-3"
                >
                  Proceed to Checkout
                </Link>

                {/* Payment Methods */}
                <div className="text-center pt-4">
                  <p className="text-xs text-gray-600 mb-3">
                    We accept all payment methods
                  </p>
                  <div className="flex justify-center gap-2">
                    <span className="text-lg">💳</span>
                    <span className="text-lg">📱</span>
                    <span className="text-lg">🏦</span>
                    <span className="text-lg">💰</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
