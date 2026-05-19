export default function AdminCategoriesPage() {
  return (
    <section className="bg-cream py-12">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-sm font-semibold tracking-widest text-gold">ADMIN</p>
        <h1 className="font-display mt-2 text-4xl text-maroon">Categories</h1>
        <div className="mt-8 card-premium p-6">
          <p className="text-gray-600">
            Category management can now be added without changing routing. This page is reserved for
            creating and organizing shop categories.
          </p>
        </div>
      </div>
    </section>
  );
}
