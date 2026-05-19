'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';

export default function SignUpPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    const response = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      }),
    });
    const result = await response.json();

    if (!response.ok) {
      setLoading(false);
      setError(result.error || 'Could not create account');
      return;
    }

    const signInResult = await signIn('credentials', {
      redirect: false,
      email: formData.email,
      password: formData.password,
      callbackUrl: '/account',
    });

    setLoading(false);

    if (signInResult?.error) {
      router.push('/auth/login');
      return;
    }

    router.push('/account');
    router.refresh();
  };

  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-md px-4">
        <div className="card-premium p-8">
          <p className="text-sm font-semibold tracking-widest text-gold">JOIN VASTRIKA</p>
          <h1 className="font-display mt-2 text-4xl text-maroon">Create account</h1>
          <p className="mt-3 text-gray-600">
            Save your details and move through checkout faster.
          </p>

          {error && (
            <div className="mt-6 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm font-semibold text-maroon" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                value={formData.name}
                onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                className="w-full rounded border border-maroon/30 px-4 py-3 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                required
              />
            </div>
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
                minLength={8}
                value={formData.password}
                onChange={(event) => setFormData({ ...formData, password: event.target.value })}
                className="w-full rounded border border-maroon/30 px-4 py-3 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                required
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-maroon" htmlFor="confirmPassword">
                Confirm password
              </label>
              <input
                id="confirmPassword"
                type="password"
                minLength={8}
                value={formData.confirmPassword}
                onChange={(event) =>
                  setFormData({ ...formData, confirmPassword: event.target.value })
                }
                className="w-full rounded border border-maroon/30 px-4 py-3 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded bg-maroon px-6 py-3 font-semibold text-white hover:bg-maroon/90 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link href="/auth/login" className="font-semibold text-gold hover:text-maroon">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
