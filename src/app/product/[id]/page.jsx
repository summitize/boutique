'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/products';
import { useCartStore } from '@/lib/store';

export default function ProductDetailPage() {
  const params = useParams();
  const productId = parseInt(params.id);
  const product = products.find((p) => p.id === productId);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);

  const relatedProducts = products.filter(
    (p) => p.category === product?.category && p.id !== product?.id
  );

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl text-maroon mb-4">Product Not Found</h1>
          <Link href="/products" className="text-gold font-semibold">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({ ...product, selectedColor, selectedSize }, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Link href="/" className="hover:text-maroon">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-maroon">
            Products
          </Link>
          <span>/</span>
          <span className="text-maroon font-semibold">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Product Image */}
          <div className="flex items-center justify-center bg-white rounded-lg shadow-soft p-4">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-auto object-cover rounded"
            />
          </div>

          {/* Product Info */}
          <div>
            <p className="text-gold text-sm font-semibold tracking-widest mb-2">
              {product.category}
            </p>
            <h1 className="font-display text-4xl text-maroon mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex text-gold">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < Math.round(product.rating) ? 'text-gold text-lg' : 'text-gray-300 text-lg'}>
                    ★
                  </span>
                ))}
              </div>
              <span className="text-gray-600">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-maroon">
                  ₹{product.price.toLocaleString()}
                </span>
                <span className="text-lg text-gray-500 line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
                <span className="bg-maroon text-white px-3 py-1 rounded text-sm font-bold">
                  Save {product.discount}%
                </span>
              </div>
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              {product.inStock ? (
                <p className="text-green-600 font-semibold flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-600 rounded-full" />
                  In Stock - Delivery in {product.deliveryDays} days
                </p>
              ) : (
                <p className="text-red-600 font-semibold">Out of Stock</p>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-700 mb-6 leading-relaxed">
              {product.description}
            </p>

            {/* Color Selector */}
            <div className="mb-6">
              <label className="block font-semibold text-maroon mb-3">
                Color: {selectedColor}
              </label>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded border-2 transition-all ${
                      selectedColor === color
                        ? 'border-maroon bg-maroon text-white'
                        : 'border-gray-300 text-gray-700 hover:border-maroon'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mb-6">
              <label className="block font-semibold text-maroon mb-3">
                Size: {selectedSize}
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded border-2 transition-all ${
                      selectedSize === size
                        ? 'border-maroon bg-maroon text-white'
                        : 'border-gray-300 text-gray-700 hover:border-maroon'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="mb-8">
              <label className="block font-semibold text-maroon mb-3">
                Quantity
              </label>
              <div className="flex items-center gap-4 mb-6">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="border-2 border-maroon text-maroon w-10 h-10 rounded hover:bg-maroon hover:text-white transition-colors"
                >
                  −
                </button>
                <span className="text-2xl font-semibold w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="border-2 border-maroon text-maroon w-10 h-10 rounded hover:bg-maroon hover:text-white transition-colors"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`w-full py-4 rounded font-bold text-lg transition-all ${
                  added
                    ? 'bg-green-500 text-white'
                    : product.inStock
                    ? 'bg-maroon text-white hover:bg-maroon/90 shadow-soft hover:scale-105'
                    : 'bg-gray-400 text-white cursor-not-allowed'
                }`}
              >
                {added ? '✓ Added to Cart' : 'Add to Cart'}
              </button>
            </div>

            {/* Additional Info */}
            <div className="border-t pt-6 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Delivery</span>
                <span className="font-semibold text-maroon">
                  Free Delivery on orders above ₹499
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Returns</span>
                <span className="font-semibold text-maroon">
                  7 Days Easy Returns
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Quality</span>
                <span className="font-semibold text-maroon">
                  Premium Certified
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Delivery & Return Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="card-premium p-6">
            <h3 className="font-display text-xl text-maroon mb-4">
              Delivery Information
            </h3>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li>✓ Standard delivery in 3-5 working days</li>
              <li>✓ Express delivery available</li>
              <li>✓ Free delivery on orders above ₹499</li>
              <li>✓ Across India delivery</li>
              <li>✓ Tracking available</li>
            </ul>
          </div>
          <div className="card-premium p-6">
            <h3 className="font-display text-xl text-maroon mb-4">
              Return Policy
            </h3>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li>✓ 7 days easy returns</li>
              <li>✓ No questions asked refund</li>
              <li>✓ Free return shipping</li>
              <li>✓ Full refund to original payment method</li>
              <li>✓ Size or color exchange available</li>
            </ul>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mb-12">
            <h2 className="font-display text-3xl text-maroon mb-8">
              Related Products
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.slice(0, 3).map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
