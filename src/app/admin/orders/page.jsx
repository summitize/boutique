export default function AdminOrdersPage() {
  return (
    <section className="bg-cream py-12">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-sm font-semibold tracking-widest text-gold">ADMIN</p>
        <h1 className="font-display mt-2 text-4xl text-maroon">Orders</h1>
        <div className="mt-8 card-premium p-6">
          <p className="text-gray-600">
            Order management is the next admin workflow to complete: fetch orders, expose status
            updates, and show customer shipping details.
          </p>
        </div>
      </div>
    </section>
  );
}
