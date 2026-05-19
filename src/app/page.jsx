import ProductCard from '@/components/ProductCard';
import { products, testimonials } from '@/lib/products';
import Link from 'next/link';

export default function Home() {
  const featuredProducts = products.slice(0, 6);
  const trendingProducts = products.slice(6, 12);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-r from-maroon to-maroon/80 flex items-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1631379878181-8c2d6f5cb06f?w=1200")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <p className="text-gold text-sm font-semibold tracking-widest mb-4">
              WELCOME TO VASTRIKA
            </p>
            <h1 className="font-display text-5xl md:text-6xl text-white mb-6 leading-tight animate-fade-in">
              Elegant Fashion for Women & Little Stars
            </h1>
            <p className="text-peach/90 text-lg mb-8 max-w-lg">
              Discover our curated collection of premium ethnic wear. From traditional Punjabi suits to modern kurtis, find your style today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="inline-block bg-gold text-maroon px-8 py-4 rounded font-semibold hover:bg-peach shadow-soft transition-all hover:scale-105"
              >
                Shop Women
              </Link>
              <Link
                href="/products?category=Kids+Wear"
                className="inline-block border-2 border-white text-white px-8 py-4 rounded font-semibold hover:bg-white hover:text-maroon transition-all"
              >
                Shop Kids
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl text-maroon mb-12 text-center">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { name: 'Cord Sets', icon: '🎀' },
              { name: 'Punjabi Dresses', icon: '👗' },
              { name: 'Kurtis', icon: '👚' },
              { name: 'Kids Wear', icon: '👧' },
              { name: 'Festive Collection', icon: '✨' },
            ].map((cat) => (
              <Link
                key={cat.name}
                href={`/products?category=${encodeURIComponent(cat.name)}`}
                className="card-premium p-6 text-center hover:bg-maroon group transition-all"
              >
                <div className="text-5xl mb-3 group-hover:scale-125 transition-transform">
                  {cat.icon}
                </div>
                <h3 className="font-semibold text-maroon group-hover:text-white transition-colors text-sm">
                  {cat.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="font-display text-4xl text-maroon">
              Featured Collections
            </h2>
            <Link
              href="/products"
              className="text-gold font-semibold hover:text-maroon transition-colors"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Festival Banner */}
      <section className="py-12 bg-gradient-to-r from-peach to-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <p className="text-gold font-semibold tracking-widest mb-2">
                SPECIAL COLLECTION
              </p>
              <h3 className="font-display text-4xl text-maroon mb-4">
                Celebrate in Style
              </h3>
              <p className="text-gray-700 mb-6 max-w-md">
                Our festive collection brings together traditional elegance and modern fashion. Perfect for every celebration, wedding, and special moment.
              </p>
              <Link
                href="/products?category=Festive+Collection"
                className="inline-block bg-maroon text-white px-8 py-3 rounded font-semibold hover:bg-maroon/90 transition-all hover:scale-105"
              >
                Explore Festive
              </Link>
            </div>
            <div className="flex-1">
              <img
                src="https://images.unsplash.com/photo-1617897903246-719242758337?w=500&h=400&fit=crop"
                alt="Festive Collection"
                className="rounded-lg shadow-premium w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-section bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl text-maroon mb-12">
            Trending Right Now
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl text-maroon mb-12 text-center">
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="card-premium p-6">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-maroon">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                </div>
                <div className="flex text-gold mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p className="text-gray-700 italic">&quot;{testimonial.text}&quot;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Gallery Section */}
      <section className="py-section bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl text-maroon mb-4 text-center">
            Follow Us on Instagram
          </h2>
          <p className="text-center text-gray-700 mb-12">
            @vastrika.boutique - Share your moments with #VastrikaMoments
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.unsplash.com/photo-1631379878181-8c2d6f5cb06f?w=300&h=300&fit=crop',
              'https://images.unsplash.com/photo-1503342312169-f68d937755e1?w=300&h=300&fit=crop',
              'https://images.unsplash.com/photo-1598454069405-54e2f41dd97d?w=300&h=300&fit=crop',
              'https://images.unsplash.com/photo-1617897903246-719242758337?w=300&h=300&fit=crop',
            ].map((image, i) => (
              <a
                key={i}
                href="https://instagram.com/vastrika.boutique"
                target="_blank"
                rel="noopener noreferrer"
                className="relative overflow-hidden rounded-lg h-64 group"
              >
                <img
                  src={image}
                  alt="Instagram post"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-maroon/0 group-hover:bg-maroon/40 transition-all flex items-center justify-center">
                  <svg className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <use href="#instagram-icon" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-maroon text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display text-4xl mb-4">Ready to Explore?</h2>
          <p className="text-peach/90 mb-8 text-lg">
            Discover your perfect ethnic outfit from our exclusive collection
          </p>
          <Link
            href="/products"
            className="inline-block bg-gold text-maroon px-10 py-4 rounded font-semibold hover:bg-peach transition-all hover:scale-105 shadow-soft"
          >
            Start Shopping
          </Link>
        </div>
      </section>
    </div>
  );
}
