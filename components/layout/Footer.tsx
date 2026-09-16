import React from 'react';
import Link from 'next/link';
import { CONTACT_MAIL_HREF, PUBLIC_CONTACT_LABEL } from '@/lib/contact';

// Beycome-style 4-column footer, tailored to HomeMine (seller-focused).
const FEATURES = [
  { label: 'Sell my home', href: '/sell' },
  { label: 'Free home value estimate', href: '/#value-calculator' },
  { label: 'Property price estimator', href: '/#value-calculator' },
  { label: 'Yard sign & signage', href: '/sell' },
  { label: 'Professional photos & video', href: '/#why-us' },
  { label: 'Title services', href: '/sell' },
  { label: 'Recently closed homes', href: '/#closed-deals' },
];

const RESOURCES = [
  { label: 'Blog', href: '/blog' },
  { label: 'Realtor Commissions', href: '/blog/category/realtor-commissions' },
  { label: 'Contact', href: '/#contact' },
  { label: 'How it works', href: '/#sell' },
  { label: 'Real estate glossary', href: '/#faq' },
  { label: 'Seller’s guide', href: '/#why-us' },
  { label: 'FAQ', href: '/#faq' },
];

const COMPANY = [
  { label: 'About us', href: '/#why-us' },
  { label: 'Reviews', href: '/#testimonials' },
  { label: 'Press', href: '/#why-us' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Privacy & Security', href: '/privacy' },
  { label: 'Accessibility', href: '/terms' },
];

const Col: React.FC<{ title: string; links: { label: string; href: string }[] }> = ({ title, links }) => (
  <div>
    <h4 className="text-xs font-semibold tracking-[0.12em] uppercase text-neutral-400 mb-5">{title}</h4>
    <ul className="space-y-3.5 text-[17px]">
      {links.map((l) => (
        <li key={l.label}>
          <Link href={l.href} className="text-neutral-200 hover:text-accent-400 transition-colors">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

const Social = ({ href, label, children }: { href: string; label: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="text-neutral-300 hover:text-accent-400 transition-colors"
  >
    {children}
  </a>
);

export const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-950 text-neutral-300">
      <div className="container-custom py-16">
        {/* Link + contact columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <Col title="Features" links={FEATURES} />
          <Col title="Resources" links={RESOURCES} />
          <Col title="Company" links={COMPANY} />

          {/* Contact */}
          <div id="contact">
            <h4 className="text-xs font-semibold tracking-[0.12em] uppercase text-neutral-400 mb-5">Contact</h4>
            <div className="space-y-2 text-[17px] text-neutral-200">
              <a
                href="https://www.google.com/maps/search/?api=1&query=303%20N%20Glenoaks%20Blvd%20Suite%20%23200%2C%20Burbank%2C%20CA%2091502"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-accent-400 transition-colors"
              >
                303 N Glenoaks Blvd, Suite #200,<br />Burbank, CA 91502
              </a>
              <p>
                Email:{' '}
                <a
                  href={CONTACT_MAIL_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-[60] inline-block py-1 text-accent-400 underline underline-offset-2 hover:text-accent-300"
                >
                  {PUBLIC_CONTACT_LABEL}
                </a>
              </p>
              <p className="text-neutral-200">Monday to Friday — 8:00am – 8:00pm PT</p>
              <p className="text-neutral-200">Saturday — 9:00am – 5:00pm PT</p>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-stretch gap-3 mt-6">
              <Link
                href="/get-started"
                className="inline-flex items-center justify-center whitespace-nowrap px-4 py-3 rounded-md font-semibold text-white bg-accent-500 hover:bg-accent-600 transition-colors"
              >
                Schedule a call
              </Link>
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap px-4 py-3 rounded-md font-semibold text-white bg-[#25D366] hover:bg-[#1eb858] transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.748-.985zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                WhatsApp
              </a>
            </div>

            {/* Follow us */}
            <h4 className="text-xs font-semibold tracking-[0.12em] uppercase text-neutral-400 mt-8 mb-4">Follow us</h4>
            <div className="flex items-center gap-5">
              <Social href="https://www.facebook.com/profile.php?id=61588272716034" label="Facebook">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
              </Social>
              <Social href="https://www.instagram.com/homemine_com/" label="Instagram">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" /></svg>
              </Social>
              <Social href="https://www.linkedin.com/company/homemine" label="LinkedIn">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
              </Social>
              <Social href="https://x.com/homemine_com" label="Twitter">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" /></svg>
              </Social>
            </div>
          </div>
        </div>

        {/* Legal block */}
        <div className="mt-14 space-y-4 text-[15px] leading-relaxed text-neutral-500">
          <p>
            <span className="font-semibold text-neutral-400">Agreement to Terms and Privacy Policy:</span> By using
            homemine.com, you agree to our{' '}
            <Link href="/terms" className="text-accent-400 hover:underline">Terms and Conditions</Link> and our{' '}
            <Link href="/privacy" className="text-accent-400 hover:underline">Privacy Policy</Link>.
          </p>
          <p>
            <span className="font-semibold text-neutral-400">Legal Disclaimer:</span> Information is current as of
            June 2026. HomeMine and its affiliates may modify or discontinue products and benefits without notice.
            Eligibility requirements must be met. No guarantee, warranty, or representation of any kind is made
            regarding the completeness or accuracy of descriptions, estimates, or measurements (including home-value
            estimates, savings figures, square-footage measurements, and property condition); all such figures are
            illustrative and depend on your final sale price, property condition, and market conditions. They should
            be independently verified, and HomeMine expressly disclaims any liability in connection therewith.
          </p>
          <p>
            <span className="font-semibold text-neutral-400">Trademark Notice:</span> Logos and trademarks on our
            website are used to illustrate industry partnerships and do not imply endorsement unless explicitly
            stated. All trademarks belong to their respective owners, and we comply with trademark laws.
          </p>
          <p>
            <span className="font-semibold text-neutral-400">Brokerage &amp; Affiliations:</span> HomeMine is a
            marketing platform that connects homeowners with licensed real-estate professionals; it is not itself a
            brokerage and does not provide brokerage, mortgage, or title services. Listing and brokerage services are
            provided by eXp Realty of California, Inc. (CA DRE# 02188471). Any affiliated mortgage, title, or escrow
            providers operate as separate entities, each governed by its own management as required by law.
          </p>
          <p>CalDRE #02188471</p>
          <p>
            <span className="font-semibold text-neutral-400">Listings Information:</span> Listing and market data are
            updated regularly and provided exclusively for homeowners&apos; personal, non-commercial use in evaluating,
            pricing, and marketing their own property. All information is deemed reliable but is not guaranteed accurate
            and should be independently verified.
          </p>
          <p>
            Broker compensation is fully negotiable and is not fixed, controlled, recommended, or suggested by law or
            any multiple listing service or association of REALTORS&reg;. HomeMine fully supports the Equal Housing
            Opportunity laws.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-8 border-t border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-neutral-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-label="Equal Housing Opportunity">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 11l9-7 9 7M5 9.5V20h14V9.5M9.5 20v-5h5v5" />
            </svg>
            <span>
              All rights reserved, Copyright {new Date().getFullYear()}{' '}
              <span className="font-inter font-semibold text-neutral-300">HomeMine&trade;</span> · Made with passion in the USA.
            </span>
          </div>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-accent-400 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-accent-400 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
