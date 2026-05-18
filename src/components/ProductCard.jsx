'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/lib/store';

export default function ProductCard({ product }) {
  const [quantity, setQuantity] = useState(1);
  const [showAdded, setShowAdded] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setShowAdded(true);
    setTimeout(() => setShowAdded(false), 2000);
  };

  return (
    <div className="card-premium overflow-hidden group">
      {/* Image Container */}
      <div className="relative h-80 overflow-hidden bg-beige">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {product.discount > 0 && (
          <div className="absolute top-3 right-3 bg-maroon text-white px-3 py-1 rounded-full text-sm font-bold">
            -{product.discount}%
          </div>
        )}
        {product.inStock && (
          <div className="absolute top-3 left-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            In Stock
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        <p className="text-xs text-gold font-semibold tracking-widest mb-2">
          {product.category}
        </p>

        {/* Product Name */}
        <Link href={`/product/${product.id}`}>
          <h3 className="font-display text-lg text-maroon mb-2 line-clamp-2 hover:text-gold transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex text-gold">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={i < Math.round(product.rating) ? 'text-gold' : 'text-gray-300'}>
                ★
              </span>
            ))}
          </div>
          <span className="text-xs text-gray-600">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-2xl font-bold text-maroon">
            ₹{product.price.toLocaleString()}
          </span>
          <span className="text-sm text-gray-500 line-through">
            ₹{product.originalPrice.toLocaleString()}
          </span>
        </div>

        {/* Quantity Selector */}
        <div className="flex items-center gap-2 mb-4">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="border border-maroon text-maroon w-8 h-8 rounded hover:bg-maroon hover:text-white transition-colors"
          >
            −
          </button>
          <span className="font-semibold text-center flex-1">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="border border-maroon text-maroon w-8 h-8 rounded hover:bg-maroon hover:text-white transition-colors"
          >
            +
          </button>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className={`w-full py-2 rounded font-semibold transition-all duration-300 ${
            showAdded
              ? 'bg-green-500 text-white'
              : 'bg-maroon text-white hover:bg-maroon/90 shadow-soft'
          }`}
        >
          {showAdded ? '✓ Added to Cart' : 'Add to Cart'}
        </button>

        {/* Quick View Link */}
        <Link
          href={`/product/${product.id}`}
          className="block text-center mt-2 text-gold text-sm font-semibold hover:text-maroon transition-colors"
        >
          Quick View
        </Link>
      </div>
    </div>
  );
}
