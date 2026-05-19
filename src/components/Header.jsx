'use client';

import { useState } from 'react';
import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react';
import { useCartStore } from '@/lib/store';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const cartItems = useCartStore((state) => state.cartItems);
  const totalItems = useCartStore((state) => state.getTotalItems());
  const { data: session } = useSession();
  const userRole = session?.user?.role;

  return (
    <header className="sticky top-0 z-50 bg-cream shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <div className="text-3xl font-display text-maroon hover:text-gold transition-colors">
              Vastrika
            </div>
            <div className="text-xs text-gold font-semibold tracking-widest">
              BOUTIQUE
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-maroon font-medium text-sm"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="text-gray-700 hover:text-maroon font-medium text-sm"
            >
              Shop
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-maroon font-medium text-sm"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-gray-700 hover:text-maroon font-medium text-sm"
            >
              Contact
            </Link>
            {userRole === 'admin' && (
              <Link
                href="/admin"
                className="text-gray-700 hover:text-maroon font-medium text-sm"
              >
                Admin
              </Link>
            )}
          </nav>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-6">
            {session?.user ? (
              <div className="hidden sm:flex items-center gap-3">
                <Link
                  href="/account"
                  className="text-sm font-semibold text-maroon hover:text-gold"
                >
                  Account
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="text-sm font-semibold text-gray-600 hover:text-maroon"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="hidden sm:inline-block text-sm font-semibold text-maroon hover:text-gold"
              >
                Sign in
              </Link>
            )}

            {/* Cart Icon */}
            <Link href="/cart" className="relative group">
              <svg
                className="w-6 h-6 text-maroon group-hover:text-gold transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-maroon text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-maroon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    mobileMenuOpen
                      ? 'M6 18L18 6M6 6l12 12'
                      : 'M4 6h16M4 12h16M4 18h16'
                  }
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="md:hidden bg-beige px-4 py-4 space-y-3">
          <Link
            href="/"
            className="block text-gray-700 hover:text-maroon font-medium py-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/products"
            className="block text-gray-700 hover:text-maroon font-medium py-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            Shop
          </Link>
          <Link
            href="/about"
            className="block text-gray-700 hover:text-maroon font-medium py-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="/contact"
            className="block text-gray-700 hover:text-maroon font-medium py-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </Link>
          {userRole === 'admin' && (
            <Link
              href="/admin"
              className="block text-gray-700 hover:text-maroon font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Admin
            </Link>
          )}
          {session?.user ? (
            <>
              <Link
                href="/account"
                className="block text-gray-700 hover:text-maroon font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Account
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  signOut({ callbackUrl: '/' });
                }}
                className="block w-full text-left text-gray-700 hover:text-maroon font-medium py-2"
              >
                Sign out
              </button>
            </>
          ) : (
            <Link
              href="/auth/login"
              className="block text-gray-700 hover:text-maroon font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sign in
            </Link>
          )}
        </nav>
      )}
    </header>
  );
}
