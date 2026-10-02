import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { CONTACT_MAIL_HREF, PUBLIC_CONTACT_LABEL } from '@/lib/contact';
import styles from './Footer.module.css';

const SELL = [
  { label: 'List your home', href: '/sell' },
  { label: 'Home value estimate', href: '/#home-value' },
  { label: 'Savings calculator', href: '/#value-calculator' },
  { label: 'Full-service listing', href: '/#sell' },
  { label: 'Recently closed homes', href: '/#closed-deals' },
];

const LEARN = [
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Why HomeMine', href: '/#why-us' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Blog', href: '/blog' },
  { label: 'Commission calculator', href: '/blog/tools/commission-calculator' },
];

const COMPANY = [
  { label: 'Reviews', href: '/#testimonials' },
  { label: 'Press', href: '/#press' },
  { label: 'About us', href: '/#why-us' },
];

const Social = ({ href, label, children }: { href: string; label: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={styles.social}>
    {children}
  </a>
);

export const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.accent} />
      <div className={styles.wrap}>
        <div className={styles.cta}>
          <div>
            <span className={styles.badge}>1.5% listing fee</span>
            <p className={styles.ctaTitle}>Keep more of your equity.</p>
            <p className={styles.ctaSub}>Sell with a top local agent — free to start, no obligation.</p>
          </div>
          <div className={styles.ctaActions}>
            <Link href="/sell" className={styles.primaryBtn}>
              List your home
            </Link>
            <a href={CONTACT_MAIL_HREF} target="_blank" rel="noopener noreferrer" className={styles.ghostBtn}>
              Email {PUBLIC_CONTACT_LABEL}
            </a>
          </div>
        </div>

        <div className={styles.grid}>
          <div>
            <Logo size="lg" />
            <p className={styles.brandBlurb}>
              HomeMine matches sellers with vetted local agents so you can sell faster and keep more at closing.
            </p>
            <div className={styles.socials}>
              <Social href="https://www.facebook.com/profile.php?id=61588272716034" label="Facebook">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </Social>
              <Social href="https://www.instagram.com/homemine_com/" label="Instagram">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
                </svg>
              </Social>
              <Social href="https://www.linkedin.com/company/homemine" label="LinkedIn">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </Social>
              <Social href="https://x.com/homemine_com" label="Twitter">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </Social>
            </div>
          </div>

          <div>
            <h4 className={styles.colTitle}>Sell</h4>
            <ul className={styles.links}>
              {SELL.map((l) => (
                <li key={l.label}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={styles.colTitle}>Learn</h4>
            <ul className={styles.links}>
              {LEARN.map((l) => (
                <li key={l.label}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={styles.colTitle}>Company</h4>
            <ul className={styles.links}>
              {COMPANY.map((l) => (
                <li key={l.label}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div id="contact" className={styles.contactCard}>
            <h4 className={styles.colTitle}>Contact</h4>
            <a
              href="https://www.google.com/maps/search/?api=1&query=303%20N%20Glenoaks%20Blvd%20Suite%20%23200%2C%20Burbank%2C%20CA%2091502"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactRow}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-5.4 7-11a7 7 0 10-14 0c0 5.6 7 11 7 11z" />
                <circle cx="12" cy="10" r="2.2" />
              </svg>
              <span>
                303 N Glenoaks Blvd, Suite #200
                <br />
                Burbank, CA 91502
              </span>
            </a>
            <a href={CONTACT_MAIL_HREF} target="_blank" rel="noopener noreferrer" className={styles.contactRow}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16v12H4z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7l8 6 8-6" />
              </svg>
              {PUBLIC_CONTACT_LABEL}
            </a>
            <p className={styles.hours}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="8" />
                <path strokeLinecap="round" d="M12 8v4l3 2" />
              </svg>
              <span>
                Mon–Fri 8:00am–8:00pm PT
                <br />
                Sat 9:00am–5:00pm PT
              </span>
            </p>
          </div>
        </div>

        <details className={styles.legal}>
          <summary>Legal disclosures</summary>
          <div className={styles.legalBody}>
            <p>
              By using homemine.com, you agree to our <Link href="/terms">Terms</Link> and{' '}
              <Link href="/privacy">Privacy Policy</Link>. Information is current as of June 2026. Estimates and
              savings figures are illustrative and should be independently verified.
            </p>
            <p>
              HomeMine is a marketing platform that connects homeowners with licensed real-estate professionals; it is
              not itself a brokerage. Listing and brokerage services are provided by eXp Realty of California, Inc. (CA
              DRE# 02188471). Broker compensation is fully negotiable. Equal Housing Opportunity.
            </p>
          </div>
        </details>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} HomeMine™ · CalDRE #02188471 · Made in the USA</span>
          <div className={styles.bottomLinks}>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/accessibility">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
