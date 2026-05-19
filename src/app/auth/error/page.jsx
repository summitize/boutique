import Link from 'next/link';

export default function AuthErrorPage() {
  return (
    <section className="bg-cream py-20">
      <div className="mx-auto max-w-lg px-4 text-center">
        <div className="card-premium p-8">
          <p className="text-sm font-semibold tracking-widest text-gold">AUTHENTICATION</p>
          <h1 className="font-display mt-2 text-4xl text-maroon">Something went wrong</h1>
          <p className="mt-4 text-gray-600">
            We could not complete that sign-in attempt. Please try again or use another method.
          </p>
          <Link
            href="/auth/login"
            className="mt-8 inline-block rounded bg-maroon px-8 py-3 font-semibold text-white hover:bg-maroon/90"
          >
            Back to sign in
          </Link>
        </div>
      </div>
    </section>
  );
}
