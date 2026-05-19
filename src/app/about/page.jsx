'use client';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-gradient-to-r from-maroon to-maroon/80 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-5xl mb-4">About Vastrika</h1>
          <p className="text-peach/90 text-lg">
            Celebrating ethnic elegance since day one
          </p>
        </div>
      </div>

      {/* Our Story */}
      <section className="py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-4xl text-maroon mb-6">
                Our Story
              </h2>
              <p className="text-gray-700 mb-4 leading-relaxed text-lg">
                Vastrika Boutique was born from a passion for celebrating the
                timeless elegance of Indian ethnic fashion. What started as a small
                dream in the heart of Maharashtra has blossomed into a beloved
                destination for premium ethnic wear.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed text-lg">
                We believe that every woman deserves to feel confident and beautiful
                in her ethnic wear. Our curated collections blend traditional craftsmanship
                with modern sensibilities, creating pieces that are both timeless and
                contemporary.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                From elegant Punjabi suits to charming kids&apos; collections, every piece
                in our boutique is selected with care and love. We&apos;re not just selling
                clothes; we&apos;re celebrating Indian heritage and femininity.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1631379878181-8c2d6f5cb06f?w=500&h=600&fit=crop"
                alt="Our boutique"
                className="rounded-lg shadow-premium w-full"
              />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gold rounded-lg opacity-20" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-section bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl text-maroon mb-12 text-center">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '✨',
                title: 'Premium Quality',
                desc: 'We never compromise on quality. Every piece is crafted with the finest materials and attention to detail.',
              },
              {
                icon: '❤️',
                title: 'Customer First',
                desc: 'Your satisfaction is our priority. We offer easy returns, fast delivery, and exceptional customer service.',
              },
              {
                icon: '🌟',
                title: 'Ethnic Excellence',
                desc: 'We celebrate Indian culture through our designs, supporting traditional craftsmanship and artisans.',
              },
            ].map((value, i) => (
              <div key={i} className="card-premium p-8 text-center">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="font-display text-2xl text-maroon mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-700">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl text-maroon mb-12 text-center">
            Meet the Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Pooja Sharma',
                role: 'Founder & Creative Director',
                image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
              },
              {
                name: 'Anaya Deshmukh',
                role: 'Head of Collections',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
              },
              {
                name: 'Sneha Patel',
                role: 'Customer Experience Manager',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
              },
            ].map((member, i) => (
              <div key={i} className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-40 h-40 rounded-full mx-auto mb-4 object-cover shadow-soft"
                />
                <h3 className="font-display text-xl text-maroon">{member.name}</h3>
                <p className="text-gold text-sm font-semibold">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-section bg-maroon text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '5K+', label: 'Happy Customers' },
              { number: '200+', label: 'Premium Products' },
              { number: '4.8★', label: 'Average Rating' },
              { number: '50+', label: 'Artisan Partners' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-4xl font-bold text-gold mb-2">
                  {stat.number}
                </div>
                <p className="text-peach/90">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-beige text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-display text-4xl text-maroon mb-4">
            Join Our Community
          </h2>
          <p className="text-gray-700 mb-8 text-lg">
            Be part of our growing family of ethnic wear enthusiasts
          </p>
          <a
            href="https://instagram.com/vastrika.boutique"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-maroon text-white px-10 py-4 rounded font-semibold hover:bg-maroon/90 transition-all hover:scale-105"
          >
            Follow Us on Instagram
          </a>
        </div>
      </section>
    </div>
  );
}
