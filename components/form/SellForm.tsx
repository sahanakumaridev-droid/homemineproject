'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { usePropertyStore } from '@/lib/store/propertyStore';
import type { LocationResult } from '@/lib/places';
import { submitLead } from '@/lib/api';
import { LocationSearch } from '@/components/ui/LocationSearch';
import { SellTrustPanel } from '@/components/form/SellTrustPanel';
import { PriceRangeModal } from '@/components/form/PriceRangeModal';
import {
  PROPERTY_TYPES,
  PropertyTypeIcon,
  MapPreview,
  DefaultMapPreview,
  useDefaultMapCenter,
} from '@/components/form/HomeFacts';

const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
// Accept US/international numbers: 10–15 digits, optionally with a leading "+",
// and only allow phone-style characters in the raw input.
const isValidPhone = (v: string) => {
  if (!/^[\d\s\-()+]+$/.test(v.trim())) return false;
  const digits = v.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
};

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

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(0);
  const [priceModalOpen, setPriceModalOpen] = useState(false);
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; phone?: string; options?: string; price?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [addressText, setAddressText] = useState('');

  const hasPriceRange = priceMin > 0 && priceMax > 0;
  const hasAddress = !!location || addressText.trim().length >= 5;

  const handleSelect = (result: LocationResult) => {
    setLocation(result);
    setAddressText(result.formatted);
    setEditingLocation(false);
  };

  const validate = () => {
    const e: typeof errors = {};
    if (!firstName.trim()) e.name = 'Enter your first name';
    if (!lastName.trim()) e.name = e.name || 'Enter your last name';
    if (!isValidEmail(email)) e.email = 'Enter a valid email';
    if (!isValidPhone(phone)) e.phone = 'Enter a valid phone number';
    if (!propertyType) e.options = 'Select a property type';
    if (!hasPriceRange) e.price = 'Set an estimated value range';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const canSubmit =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    isValidEmail(email) &&
    isValidPhone(phone) &&
    hasPriceRange &&
    agree &&
    hasAddress &&
    !!propertyType;

  const handleSubmit = async () => {
    if (submitting) return;
    if (!validate()) return;

    setSubmitting(true);
    try {
      const addressStr =
        location?.formatted ||
        [location?.street, location?.city, location?.state, location?.zip].filter(Boolean).join(', ') ||
        addressText;

      const payload = {
        buyOrSell: 'sell',
        firstName,
        lastName,
        email,
        phone,
        address: addressStr,
        listingType,
        propertyType,
        priceRange: `$${priceMin.toLocaleString('en-US')} - $${priceMax.toLocaleString('en-US')}`,
        estimatedValueMin: priceMin,
        estimatedValueMax: priceMax,
        estimatedValue: Math.round((priceMin + priceMax) / 2),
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

      // Routes to /sendmail.php on the static GoDaddy build, /api/submit-lead in dev.
      await submitLead(payload);
      router.push('/thank-you');
    } catch (err) {
      console.error('Form submission error:', err);
      router.push('/thank-you');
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
                  onTextChange={setAddressText}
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

          <hr className="border-gray-100" />

          {/* Contact — first & last name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                First name<span className="text-accent-500 ml-0.5">*</span>
              </label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value);
                  setErrors((p) => ({ ...p, name: undefined }));
                }}
                placeholder="Jane"
                className={inputCls(errors.name)}
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Last name<span className="text-accent-500 ml-0.5">*</span>
              </label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => {
                  setLastName(e.target.value);
                  setErrors((p) => ({ ...p, name: undefined }));
                }}
                placeholder="Smith"
                className={inputCls(errors.name && !lastName.trim() ? errors.name : undefined)}
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Email<span className="text-accent-500 ml-0.5">*</span>
            </label>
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
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Phone number<span className="text-accent-500 ml-0.5">*</span>
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value.replace(/[^\d\s\-()+]/g, '').slice(0, 20));
                setErrors((p) => ({ ...p, phone: undefined }));
              }}
              onBlur={() => {
                if (phone.trim() && !isValidPhone(phone)) {
                  setErrors((p) => ({ ...p, phone: 'Enter a valid phone number' }));
                }
              }}
              placeholder="(555) 123-4567"
              inputMode="tel"
              className={inputCls(errors.phone)}
            />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
          </div>

          <hr className="border-gray-100" />

          {/* Options — property type */}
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
                    onClick={() => {
                      setFacts({ propertyType: t.value });
                      setErrors((p) => ({ ...p, options: undefined }));
                    }}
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
            {errors.options && <p className="text-red-500 text-sm mt-1">{errors.options}</p>}
          </div>

          {/* Pricing — estimated home value */}
          <div>
            <label className="block text-base font-semibold text-gray-900 mb-1">
              Estimated home value<span className="text-accent-500 ml-0.5">*</span>
            </label>
            <p className="text-sm text-gray-500 mb-3">A rough range is fine — you can change it anytime.</p>
            <button
              type="button"
              onClick={() => setPriceModalOpen(true)}
              className={`w-full h-16 px-4 flex items-center justify-between gap-3 text-left bg-white border rounded-xl hover:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition ${
                errors.price ? 'border-red-400' : 'border-gray-300'
              }`}
            >
              {hasPriceRange ? (
                <span className="text-2xl font-semibold text-gray-900 truncate">
                  ${priceMin.toLocaleString('en-US')} – ${priceMax.toLocaleString('en-US')}
                </span>
              ) : (
                <span className="text-base font-normal text-gray-400">Set price range</span>
              )}
              <svg className="w-5 h-5 text-gray-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
            {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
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

          {(!hasAddress || !propertyType) && (
            <p className="text-sm text-gray-400 text-center">
              {!hasAddress ? 'Add your property location above to continue.' : 'Select a property type above to continue.'}
            </p>
          )}
        </div>

        {/* RIGHT — one sticky sidebar (map + trust panel) running the full height of the form */}
        <div className="order-2 lg:sticky lg:top-28 space-y-6">
          {location ? (
            <MapPreview location={location} onUpdate={() => setEditingLocation(true)} />
          ) : (
            <DefaultMapPreview center={defaultCenter} />
          )}
          <SellTrustPanel />
        </div>
      </div>

      <PriceRangeModal
        open={priceModalOpen}
        onClose={() => setPriceModalOpen(false)}
        initialMin={priceMin}
        initialMax={priceMax}
        onApply={(min, max) => {
          setPriceMin(min);
          setPriceMax(max);
          setErrors((p) => ({ ...p, price: undefined }));
        }}
      />
    </div>
  );
};

export default SellForm;
