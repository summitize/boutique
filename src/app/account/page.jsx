'use client';

import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react';

export default function AccountPage() {
  const { data: session, status } = useSession();
  const user = session?.user;

  return (
    <section className="bg-cream py-12">
      <div className="mx-auto max-w-5xl px-4">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold tracking-widest text-gold">MY ACCOUNT</p>
            <h1 className="font-display mt-2 text-4xl text-maroon">
              {status === 'loading' ? 'Loading account...' : `Hello, ${user?.name || 'there'}`}
            </h1>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="self-start rounded border border-maroon px-5 py-2 font-semibold text-maroon hover:bg-maroon hover:text-white sm:self-auto"
          >
            Sign out
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="card-premium p-6">
            <p className="text-sm font-semibold text-gray-500">Email</p>
            <p className="mt-2 break-words font-semibold text-maroon">{user?.email}</p>
          </div>
          <div className="card-premium p-6">
            <p className="text-sm font-semibold text-gray-500">Role</p>
            <p className="mt-2 font-semibold capitalize text-maroon">{user?.role || 'user'}</p>
          </div>
          <div className="card-premium p-6">
            <p className="text-sm font-semibold text-gray-500">Orders</p>
            <p className="mt-2 font-semibold text-maroon">Ready for order history</p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Link href="/products" className="card-premium p-6">
            <h2 className="font-display text-2xl text-maroon">Continue shopping</h2>
            <p className="mt-2 text-gray-600">Browse new arrivals and festive favorites.</p>
          </Link>
          {user?.role === 'admin' && (
            <Link href="/admin" className="card-premium p-6">
              <h2 className="font-display text-2xl text-maroon">Admin dashboard</h2>
              <p className="mt-2 text-gray-600">Manage products, orders, and boutique data.</p>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
