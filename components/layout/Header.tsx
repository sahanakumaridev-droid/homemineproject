'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/ui/Logo';
import { SignInModal } from '@/components/auth/SignInModal';
import { useAuthStore } from '@/lib/store/authStore';
import { isGoogleSignInConfigured } from '@/lib/googleAuth';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const signOut = useAuthStore((s) => s.signOut);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/sell', label: 'Sell' },
    { href: '/blog', label: 'Blog' },
    { href: '/#why-us', label: 'Why Us' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/#')) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const navLinkCls = (href: string) =>
    `relative whitespace-nowrap rounded-full px-4 py-2 text-[15px] font-semibold tracking-tight transition-colors duration-200 ${
      isActive(href)
        ? 'text-primary-700 bg-primary-50'
        : 'text-neutral-700 hover:text-primary-700 hover:bg-neutral-50'
    }`;

  return (
    <header
      className={`fixed left-0 right-0 z-40 bg-white transition-shadow duration-300 ${
        isScrolled ? 'shadow-[0_4px_24px_rgba(16,35,60,0.08)]' : 'shadow-[0_1px_0_rgba(16,35,60,0.06)]'
      }`}
    >
      {/* Brand accent strip */}
      <div className="h-[3px] bg-gradient-to-r from-primary-500 via-primary-400 to-accent-500" />

      {/* Main navigation */}
      <nav className="container-custom font-[family-name:var(--font-poppins)]">
        <div
          className={`relative flex items-center justify-between gap-4 transition-all duration-300 ${
            isScrolled ? 'py-3' : 'py-4'
          }`}
        >
          {/* LEFT nav links (desktop) */}
          <div className="hidden lg:flex items-center gap-2 rounded-full bg-neutral-50/80 p-1.5 ring-1 ring-black/[0.03]">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={navLinkCls(link.href)}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Logo — left on mobile, true page-center on desktop regardless of
              how wide the nav links / CTA groups are. */}
          <div className="lg:hidden">
            <Logo size="md" />
          </div>
          <div className="hidden lg:block lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
            <Logo size="lg" />
          </div>

          {/* RIGHT — primary CTA + account (desktop) */}
          <div className="hidden lg:flex items-center gap-4">
            {(user || isGoogleSignInConfigured) &&
              (user ? (
                <div className="group relative">
                  <button className="flex items-center gap-2 text-[15px] font-semibold text-neutral-800">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={user.picture} alt={user.name} className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" />
                    {user.name.split(' ')[0]}
                  </button>
                  <div className="absolute right-0 top-full pt-2 hidden group-hover:block">
                    <button
                      onClick={signOut}
                      className="whitespace-nowrap bg-white shadow-lg ring-1 ring-black/5 rounded-xl px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
                    >
                      Sign out
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setSignInOpen(true)}
                  className="rounded-full border border-neutral-200 px-5 py-2.5 text-[15px] font-semibold text-neutral-700 transition-colors hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700"
                >
                  Sign in
                </button>
              ))}
            <Link
              href="/sell"
              className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-accent-500 to-accent-600 px-5 py-2.5 text-[15px] font-bold text-white shadow-lg shadow-accent-500/25 transition-all hover:shadow-xl hover:shadow-accent-500/35 hover:-translate-y-0.5"
            >
              List Your Home
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 hover:bg-neutral-100 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-neutral-700" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              {isMobileMenuOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pb-4 space-y-1 animate-fade-in border-t border-gray-100 pt-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center px-4 py-3 rounded-xl font-medium transition-colors ${
                  isActive(link.href) ? 'bg-primary-50 text-primary-700' : 'text-neutral-700 hover:bg-neutral-50'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/sell"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center mx-4 mt-2 px-4 py-3 rounded-xl bg-accent-500 text-white font-semibold transition-colors hover:bg-accent-600"
            >
              List Your Home
            </Link>

            {user ? (
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  signOut();
                }}
                className="flex w-full items-center gap-3 px-4 py-3 rounded-xl font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={user.picture} alt={user.name} className="w-6 h-6 rounded-full" referrerPolicy="no-referrer" />
                Sign out ({user.name.split(' ')[0]})
              </button>
            ) : (
              isGoogleSignInConfigured && (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setSignInOpen(true);
                  }}
                  className="flex w-full items-center px-4 py-3 rounded-xl font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
                >
                  Sign in
                </button>
              )
            )}
            <a
              href="mailto:info@homemine.com"
              className="flex items-center gap-2 px-4 py-3 text-sm text-neutral-500"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l9 6 9-6M3 8v8a2 2 0 002 2h14a2 2 0 002-2V8M3 8a2 2 0 012-2h14a2 2 0 012 2" />
              </svg>
              info@homemine.com
            </a>
          </div>
        )}
      </nav>

      {/* Sign in / New account modal */}
      <SignInModal open={signInOpen} onClose={() => setSignInOpen(false)} />
    </header>
  );
};
