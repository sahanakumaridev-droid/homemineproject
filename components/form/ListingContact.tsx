'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { usePropertyStore } from '@/lib/store/propertyStore';
import { staticMapUrl, googleMapsLink } from '@/lib/places';
import { SellTrustPanel } from '@/components/form/SellTrustPanel';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const isValidPhone = (v: string) => v.replace(/\D/g, '').length >= 10;

/** Format a raw digit string as "1,234,567". */
const formatPrice = (digits: string) => {
  const clean = digits.replace(/\D/g, '');
  if (!clean) return '';
  return Number(clean).toLocaleString('en-US');
};

const QUICK_PRICES = [250000, 400000, 600000, 850000, 1000000];

// ---------------------------------------------------------------------------
// Main step — beycome-style "set your price + contact"
// ---------------------------------------------------------------------------
export const ListingContact: React.FC<{ onBack?: () => void; embedded?: boolean }> = ({
  onBack,
  embedded = false,
}) => {
  const router = useRouter();
  const { location, listingType, propertyType, beds, baths, halfBaths, livingAreaSqft, lotSize, lotUnit } =
    usePropertyStore();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [price, setPrice] = useState(''); // formatted string, e.g. "420,000"
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; phone?: string; price?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  const priceNumber = Number(price.replace(/\D/g, '')) || 0;
  const nameParts = fullName.trim().split(/\s+/).filter(Boolean);

  const validate = () => {
    const e: typeof errors = {};
    if (nameParts.length < 2) e.name = 'Enter your first and last name';
    if (!isValidEmail(email)) e.email = 'Enter a valid email';
    if (!isValidPhone(phone)) e.phone = 'Enter a valid phone number';
    if (priceNumber <= 0) e.price = 'Set an estimated value';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const canSubmit =
    nameParts.length >= 2 &&
    isValidEmail(email) &&
    isValidPhone(phone) &&
    priceNumber > 0 &&
    agree &&
    !!location &&
    !!propertyType;

  const handleSubmit = async () => {
    if (submitting) return;
    if (!validate()) return;

    setSubmitting(true);
    try {
      const firstName = nameParts[0];
      const lastName = nameParts.slice(1).join(' ');
      const addressStr =
        location?.formatted ||
        [location?.street, location?.city, location?.state, location?.zip].filter(Boolean).join(', ');

      const payload = {
        buyOrSell: 'sell',
        firstName,
        lastName,
        email,
        phone,
        address: addressStr,
        listingType,
        propertyType,
        priceRange: `$${formatPrice(price)}`,
        estimatedValue: priceNumber,
        // exact geocoded location + home facts
        latitude: location?.lat,
        longitude: location?.lng,
        placeId: location?.placeId,
        beds,
        baths,
        halfBaths,
        livingAreaSqft,
        lotSize: lotSize ? `${lotSize} ${lotUnit}` : '',
        submittedAt: new Date().toISOString(),
      };

      const isLocal =
        window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      const useApiRoutes = isLocal || process.env.NEXT_PUBLIC_USE_API_ROUTES === 'true';
      const res = await fetch(useApiRoutes ? '/api/submit-buyer-lead' : '/sendmail.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Submission failed');
      router.push('/thank-you');
    } catch (err) {
      console.error('Form submission error:', err);
      alert('Something went wrong submitting your form. Please try again or call us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls = (err?: string) =>
    `w-full h-14 px-4 text-base text-gray-800 placeholder:text-gray-400 bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition ${
      err ? 'border-red-400' : 'border-gray-300'
    }`;

  const body = (
    <div className="max-w-5xl mx-auto px-4 py-8 md:py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Set your price &amp; get matched</h1>
        <p className="mt-2 text-gray-500">
          A couple of details and we&apos;ll connect you with top local agents — free, no obligation.
        </p>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 lg:gap-10 lg:items-start">
      <div className="order-1">
        {/* Pinned-location confirmation — only in standalone mode (the map is
            already shown above when embedded on the single page). */}
        {!embedded && location && (
          <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl p-3 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={staticMapUrl(location.lat, location.lng, { width: 160, height: 120, zoom: 16, maptype: 'hybrid' })}
              alt="Property location"
              className="w-20 h-16 rounded-xl object-cover flex-shrink-0"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-gray-900 truncate">
                {location.street || location.city || 'Your property'}
              </p>
              <p className="text-xs text-gray-500 truncate">{location.formatted}</p>
              <a
                href={googleMapsLink(location.lat, location.lng)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary-600 hover:underline"
              >
                View on map
              </a>
            </div>
            {onBack && (
              <button onClick={onBack} className="text-sm text-primary-600 hover:underline flex-shrink-0">
                Edit
              </button>
            )}
          </div>
        )}

        <div className={`bg-white rounded-2xl shadow-xl ring-1 ring-black/5 p-6 md:p-8 space-y-6 ${!embedded && location ? 'mt-6' : ''}`}>
          {/* Estimated home value — the easy, prominent field */}
          <div>
            <label className="block text-base font-semibold text-gray-900 mb-1">
              Estimated home value
            </label>
            <p className="text-sm text-gray-400 mb-3">A rough number is fine — you can change it anytime.</p>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-semibold text-gray-400">$</span>
              <input
                type="text"
                inputMode="numeric"
                value={price}
                onChange={(e) => {
                  setPrice(formatPrice(e.target.value));
                  setErrors((p) => ({ ...p, price: undefined }));
                }}
                placeholder="400,000"
                className={`w-full h-16 pl-10 pr-4 text-2xl font-semibold text-gray-900 placeholder:text-gray-300 bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition ${
                  errors.price ? 'border-red-400' : 'border-gray-300'
                }`}
              />
            </div>
            {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
            {/* Quick picks */}
            <div className="flex flex-wrap gap-2 mt-3">
              {QUICK_PRICES.map((p) => {
                const selected = priceNumber === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      setPrice(formatPrice(String(p)));
                      setErrors((e) => ({ ...e, price: undefined }));
                    }}
                    className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
                      selected
                        ? 'bg-primary-600 text-white border-primary-600'
                        : 'bg-white text-gray-600 border-gray-300 hover:border-primary-400'
                    }`}
                  >
                    {p >= 1000000 ? '$1M+' : `$${p / 1000}K`}
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Full name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                setErrors((p) => ({ ...p, name: undefined }));
              }}
              placeholder="Jane Smith"
              className={inputCls(errors.name)}
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((p) => ({ ...p, email: undefined }));
              }}
              placeholder="jane@email.com"
              className={inputCls(errors.email)}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value.replace(/[^\d\s\-()+]/g, '').slice(0, 20));
                setErrors((p) => ({ ...p, phone: undefined }));
              }}
              placeholder="(555) 123-4567"
              className={inputCls(errors.phone)}
            />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
          </div>

          {/* Consent */}
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="mt-0.5 w-4 h-4 flex-shrink-0 cursor-pointer"
            />
            <span className="text-xs text-gray-500 leading-relaxed">
              I agree to be contacted by HomeMine and partner agents via call, text, and email about
              selling my property. Reply &apos;stop&apos; to opt out anytime.{' '}
              <Link href="/privacy" className="underline hover:text-gray-700">Privacy Policy</Link>
            </span>
          </label>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={!canSubmit || submitting}
            className="w-full h-14 bg-accent-500 hover:bg-accent-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-accent-400/40 transition inline-flex items-center justify-center gap-2"
          >
            {submitting ? 'Finding your agents…' : 'Get my agent matches'}
            {!submitting && (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            )}
          </button>

          {(!location || !propertyType) && (
            <p className="text-sm text-gray-400 text-center">
              {!location
                ? 'Add your property location above to continue.'
                : 'Select a property type above to continue.'}
            </p>
          )}
        </div>
      </div>

      {/* Trust panel — sticky sidebar on desktop, falls below the form on mobile */}
      <div className="order-2 lg:sticky lg:top-24">
        <SellTrustPanel />
      </div>
      </div>
    </div>
  );

  // Embedded on the single-page flow: render just the form section.
  if (embedded) return body;

  // Standalone page: wrap with header bar + full-height background.
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <header className="border-b border-gray-100 bg-white/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
          {onBack ? (
            <button onClick={onBack} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
          ) : (
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Home
            </Link>
          )}
          <span className="text-sm font-medium text-gray-400">Step 2 of 2</span>
        </div>
        <div className="h-1 bg-gray-100">
          <div className="h-full w-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all" />
        </div>
      </header>
      {body}
    </div>
  );
};

export default ListingContact;
