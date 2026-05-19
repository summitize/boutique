export default function AdminProductsPage() {
  return (
    <section className="bg-cream py-12">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-sm font-semibold tracking-widest text-gold">ADMIN</p>
        <h1 className="font-display mt-2 text-4xl text-maroon">Products</h1>
        <div className="mt-8 card-premium p-6">
          <p className="text-gray-600">
            Product management is ready for the next pass: list products from `/api/products`, add
            editing forms, and wire image uploads through Cloudinary.
          </p>
        </div>
      </div>
    </section>
  );
}
