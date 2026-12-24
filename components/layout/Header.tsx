'use client';

import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Logo } from '@/components/ui/Logo';
import { SignInModal } from '@/components/auth/SignInModal';
import { useAuthStore } from '@/lib/store/authStore';
import { isGoogleSignInConfigured } from '@/lib/googleAuth';
import { CONTACT_MAIL_HREF, PUBLIC_CONTACT_LABEL } from '@/lib/contact';
import styles from './Header.module.css';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/sell', label: 'Sell' },
  { href: '/blog', label: 'Blog' },
  { href: '/#why-us', label: 'Why Us' },
];

const PILL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [hash, setHash] = useState('');
  const [pill, setPill] = useState({ x: 0, width: 0, ready: false });
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const signOut = useAuthStore((s) => s.signOut);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [pathname]);

  const isActive = (href: string) => {
    const path = pathname.endsWith('/') && pathname !== '/' ? pathname.slice(0, -1) : pathname;
    if (href === '/') return path === '/' && hash !== '#why-us';
    if (href === '/#why-us') return path === '/' && hash === '#why-us';
    return path === href || path.startsWith(`${href}/`);
  };

  useLayoutEffect(() => {
    const parent = navRef.current;
    if (!parent) return;

    const measure = () => {
      const activeEl = parent.querySelector<HTMLElement>('[data-nav-active="true"]');
      if (!activeEl) {
        setPill((p) => ({ ...p, ready: false }));
        return;
      }
      setPill({
        x: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        ready: true,
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(parent);
    document.fonts?.ready.then(measure).catch(() => undefined);
    return () => ro.disconnect();
  }, [pathname, hash]);

  return (
    <header className={isScrolled ? styles.scrolled : undefined}>
      <div className={styles.bar}>
        <div className={styles.shell}>
          <div className="relative z-10 shrink-0">
            <Logo
              size="lg"
              className="origin-left transition-transform duration-[160ms] ease-out hover:scale-[1.02] active:scale-[0.98]"
            />
          </div>

          <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden -translate-x-1/2 items-center lg:flex">
            <div ref={navRef} className={`pointer-events-auto ${styles.navTrack}`}>
              {pill.ready && (
                <motion.span
                  aria-hidden
                  className={styles.navPill}
                  initial={false}
                  animate={{ x: pill.x, width: pill.width }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: 'tween', duration: 0.32, ease: PILL_EASE }
                  }
                />
              )}
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    data-nav-active={active ? 'true' : 'false'}
                    className={`${styles.navLink} ${active ? styles.navLinkActive : ''}`}
                    onClick={() => setHash(link.href.includes('#') ? `#${link.href.split('#')[1]}` : '')}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="ml-auto hidden items-center gap-1 lg:flex">
            {(user || isGoogleSignInConfigured) &&
              (user ? (
                <div className="group relative">
                  <button className={`${styles.signIn} inline-flex items-center gap-2`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={user.picture} alt={user.name} className="h-7 w-7 rounded-full" referrerPolicy="no-referrer" />
                    {user.name.split(' ')[0]}
                  </button>
                  <div className="absolute right-0 top-full hidden pt-2 group-hover:block">
                    <button
                      onClick={signOut}
                      className="whitespace-nowrap rounded-xl bg-white px-4 py-2 text-sm font-medium text-neutral-700 shadow-lg ring-1 ring-black/5 transition-colors hover:bg-neutral-50"
                    >
                      Sign out
                    </button>
                  </div>
                </div>
              ) : (
                <button onClick={() => setSignInOpen(true)} className={styles.signIn}>
                  Sign in
                </button>
              ))}
            <Link href="/sell" className={styles.cta}>
              List Your Home
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>

          <button
            className={`${styles.menuBtn} lg:hidden`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="h-5 w-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              {isMobileMenuOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: PILL_EASE }}
              className={`${styles.mobile} lg:hidden`}
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`${styles.mobileLink} ${isActive(link.href) ? styles.mobileLinkActive : ''}`}
                  onClick={() => {
                    setHash(link.href.includes('#') ? `#${link.href.split('#')[1]}` : '');
                    setIsMobileMenuOpen(false);
                  }}
                >
                  {link.label}
                </Link>
              ))}

              <Link
                href="/sell"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`${styles.cta} mt-2 w-full justify-center`}
              >
                List Your Home
              </Link>

              {user ? (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    signOut();
                  }}
                  className={`${styles.mobileLink} w-full`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={user.picture} alt={user.name} className="mr-3 h-6 w-6 rounded-full" referrerPolicy="no-referrer" />
                  Sign out ({user.name.split(' ')[0]})
                </button>
              ) : (
                isGoogleSignInConfigured && (
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setSignInOpen(true);
                    }}
                    className={`${styles.mobileLink} w-full`}
                  >
                    Sign in
                  </button>
                )
              )}
              <a
                href={CONTACT_MAIL_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.mobileLink} text-sm font-medium text-neutral-500`}
              >
                {PUBLIC_CONTACT_LABEL}
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <SignInModal open={signInOpen} onClose={() => setSignInOpen(false)} />
    </header>
  );
};
