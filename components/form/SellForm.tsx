'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { usePropertyStore } from '@/lib/store/propertyStore';
import type { LocationResult } from '@/lib/places';
import { LocationSearch } from '@/components/ui/LocationSearch';
import { SellTrustPanel } from '@/components/form/SellTrustPanel';
import {
  PROPERTY_TYPES,
  PropertyTypeIcon,
  MapPreview,
  DefaultMapPreview,
  useDefaultMapCenter,
} from '@/components/form/HomeFacts';

const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const isValidPhone = (v: string) => v.replace(/\D/g, '').length >= 10;

/** Format a raw digit string as "1,234,567". */
const formatPrice = (digits: string) => {
  const clean = digits.replace(/\D/g, '');
  if (!clean) return '';
  return Number(clean).toLocaleString('en-US');
};

const QUICK_PRICES = [250000, 400000, 600000, 850000, 1000000];

/**
 * Single unified seller form — address, property type, price, and contact
 * info all live in one card so the page reads as one form, not two stacked
 * mini-forms. The map + trust panel sit in one sticky sidebar that runs the
 * full height of the form.
 */
export const SellForm: React.FC = () => {
  const router = useRouter();
  const { location, propertyType, setLocation, setFacts, listingType, beds, baths, halfBaths, livingAreaSqft, lotSize, lotUnit } =
    usePropertyStore();

  const [editingLocation, setEditingLocation] = useState(!location);
  const defaultCenter = useDefaultMapCenter(!location);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [price, setPrice] = useState('');
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; phone?: string; price?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  const priceNumber = Number(price.replace(/\D/g, '')) || 0;
  const nameParts = fullName.trim().split(/\s+/).filter(Boolean);

  const handleSelect = (result: LocationResult) => {
    setLocation(result);
    setEditingLocation(false);
  };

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

      const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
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

  const showSearch = !location || editingLocation;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
      <div className="flex items-baseline gap-3 mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">List your home</h1>
        <span className="text-sm text-accent-500">*Mandatory fields</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 lg:gap-10 lg:items-start">
        {/* LEFT — one unified form card, no internal page breaks */}
        <div className="order-1 bg-white rounded-2xl shadow-xl ring-1 ring-black/5 p-6 md:p-8 space-y-8">
          {/* Address */}
          <div>
            {showSearch ? (
              <>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Property location<span className="text-accent-500 ml-0.5">*</span>
                </label>
                <LocationSearch
                  variant="panel"
                  placeholder="Enter address, city, or ZIP code"
                  defaultValue={location?.formatted ?? ''}
                  onSelect={handleSelect}
                  autoFocus
                />
              </>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <span className="mt-0.5 flex-shrink-0 w-10 h-10 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold text-gray-900 leading-tight truncate">{location!.formatted}</p>
                    <span className="inline-flex items-center gap-1.5 mt-1.5 px-3 py-1 rounded-full bg-accent-500 text-white text-xs font-semibold shadow-sm">
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      For Sale
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingLocation(true)}
                  className="text-sm font-semibold text-accent-600 hover:text-accent-700 underline whitespace-nowrap"
                >
                  Change
                </button>
              </div>
            )}
          </div>

          {/* Property type */}
          <div>
            <label className="block text-base font-bold text-gray-900 mb-3">
              Which of these best describes your property?<span className="text-accent-500 ml-0.5">*</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {PROPERTY_TYPES.map((t) => {
                const selected = propertyType === t.value;
                return (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => setFacts({ propertyType: t.value })}
                    className={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 px-3 py-5 transition hover:-translate-y-0.5 ${
                      selected
                        ? 'border-accent-500 bg-accent-50 text-accent-700 shadow-md'
                        : 'border-gray-200 hover:border-gray-300 hover:shadow-sm text-gray-700'
                    }`}
                  >
                    <PropertyTypeIcon type={t.value} className={selected ? 'w-8 h-8 text-accent-600' : 'w-8 h-8 text-gray-700'} />
                    <span className="text-sm font-semibold">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Estimated home value */}
          <div>
            <label className="block text-base font-semibold text-gray-900 mb-1">Estimated home value</label>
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
              I agree to be contacted by HomeMine and partner agents via call, text, and email about selling my
              property. Reply &apos;stop&apos; to opt out anytime.{' '}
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
              {!location ? 'Add your property location above to continue.' : 'Select a property type above to continue.'}
            </p>
          )}
        </div>

        {/* RIGHT — one sticky sidebar (map + trust panel) running the full height of the form */}
        <div className="order-2 lg:sticky lg:top-24 space-y-6">
          {location ? (
            <MapPreview location={location} onUpdate={() => setEditingLocation(true)} />
          ) : (
            <DefaultMapPreview center={defaultCenter} />
          )}
          <SellTrustPanel />
        </div>
      </div>
    </div>
  );
};

export default SellForm;
