'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

interface NavbarProps {
  isRegistrationOpen: boolean;
}

export default function Navbar({ isRegistrationOpen }: NavbarProps) {
  const { user, isLoading, logout } = useAuth();

  return (
    <nav className="flex items-center justify-between border-b border-white/10 px-6 py-4">
      <div className="flex gap-6">
        <Link href="/" className="link-primary">
          Home
        </Link>
        <Link href="/assets" className="link-primary">
          Catalog
        </Link>
      </div>
      {!isLoading && (
        <div className="flex gap-6">
          {user ? (
            <>
              <Link href="/dashboard" className="link-primary">
                Dashboard
              </Link>
              <button type="button" className="link-primary" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="link-primary">
                Login
              </Link>
              {isRegistrationOpen && (
                <Link href="/register" className="link-primary">
                  Register
                </Link>
              )}
            </>
          )}
        </div>
      )}
    </nav>
  );
}
