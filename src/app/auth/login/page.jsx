'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { signIn } from 'next-auth/react';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const callbackUrl = searchParams.get('callbackUrl') || '/account';

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    const result = await signIn('credentials', {
      redirect: false,
      email: formData.email,
      password: formData.password,
      callbackUrl,
    });

    setLoading(false);

    if (result?.error) {
      setError('Invalid email or password');
      return;
    }

    router.push(result?.url || callbackUrl);
    router.refresh();
  };

  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-md px-4">
        <div className="card-premium p-8">
          <p className="text-sm font-semibold tracking-widest text-gold">WELCOME BACK</p>
          <h1 className="font-display mt-2 text-4xl text-maroon">Sign in</h1>
          <p className="mt-3 text-gray-600">
            Access your orders, saved details, and boutique checkout.
          </p>

          {error && (
            <div className="mt-6 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm font-semibold text-maroon" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                className="w-full rounded border border-maroon/30 px-4 py-3 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                required
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-maroon" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={formData.password}
                onChange={(event) => setFormData({ ...formData, password: event.target.value })}
                className="w-full rounded border border-maroon/30 px-4 py-3 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded bg-maroon px-6 py-3 font-semibold text-white hover:bg-maroon/90 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <button
            type="button"
            onClick={() => signIn('google', { callbackUrl })}
            className="mt-4 w-full rounded border border-maroon/30 bg-white px-6 py-3 font-semibold text-maroon hover:bg-beige"
          >
            Continue with Google
          </button>

          <p className="mt-6 text-center text-sm text-gray-600">
            New to Vastrika?{' '}
            <Link href="/auth/signup" className="font-semibold text-gold hover:text-maroon">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
