import Link from 'next/link';

const adminCards = [
  {
    title: 'Products',
    href: '/admin/products',
    description: 'Create, edit, and organize boutique collections.',
  },
  {
    title: 'Orders',
    href: '/admin/orders',
    description: 'Review new orders and update fulfillment status.',
  },
  {
    title: 'Categories',
    href: '/admin/categories',
    description: 'Keep shop navigation aligned with the catalog.',
  },
];

export default function AdminPage() {
  return (
    <section className="bg-cream py-12">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-sm font-semibold tracking-widest text-gold">ADMIN</p>
        <h1 className="font-display mt-2 text-4xl text-maroon">Boutique dashboard</h1>
        <p className="mt-3 max-w-2xl text-gray-600">
          Manage the storefront from one place. Product and order tools are ready to connect to the
          existing API layer.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {adminCards.map((card) => (
            <Link key={card.title} href={card.href} className="card-premium p-6">
              <h2 className="font-display text-2xl text-maroon">{card.title}</h2>
              <p className="mt-3 text-gray-600">{card.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
