'use client';

import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { usePropertyStore } from '@/lib/store/propertyStore';
import { LocationSearch } from '@/components/ui/LocationSearch';
import type { LocationResult } from '@/lib/places';
import { submitLead } from '@/lib/api';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------
const HOME_VALUE_STEPS = [
  { label: '< $150K',      value: '150k-less' },
  { label: '$150K–$350K',  value: '150k-350k' },
  { label: '$350K–$500K',  value: '350k-500k' },
  { label: '$500K–$750K',  value: '500k-750k' },
  { label: '$750K–$1M',    value: '750k-1m'   },
  { label: '$1M+',         value: '1m-more'   },
];

const PROPERTY_TYPES = [
  { value: 'single-family', label: 'Single Family' },
  { value: 'multifamily',   label: 'Multifamily'   },
  { value: 'commercial',    label: 'Commercial'     },
  { value: 'condominium',   label: 'Condominium'    },
  { value: 'townhouse',     label: 'Town House'     },
  { value: 'land',          label: 'Land'           },
];

const TIMELINES = [
  { value: 'asap',       label: 'ASAP'                  },
  { value: '1-3months',  label: '1 to 3 Months'         },
  { value: '3-6months',  label: '3 to 6 Months'         },
  { value: '6-12months', label: '6 to 12 Months'        },
  { value: '12+months',  label: 'More than 12 Months'   },
];

const US_STATES: Record<string, string> = {
  alabama:'AL', alaska:'AK', arizona:'AZ', arkansas:'AR', california:'CA',
  colorado:'CO', connecticut:'CT', delaware:'DE', florida:'FL', georgia:'GA',
  hawaii:'HI', idaho:'ID', illinois:'IL', indiana:'IN', iowa:'IA',
  kansas:'KS', kentucky:'KY', louisiana:'LA', maine:'ME', maryland:'MD',
  massachusetts:'MA', michigan:'MI', minnesota:'MN', mississippi:'MS', missouri:'MO',
  montana:'MT', nebraska:'NE', nevada:'NV', 'new hampshire':'NH', 'new jersey':'NJ',
  'new mexico':'NM', 'new york':'NY', 'north carolina':'NC', 'north dakota':'ND', ohio:'OH',
  oklahoma:'OK', oregon:'OR', pennsylvania:'PA', 'rhode island':'RI', 'south carolina':'SC',
  'south dakota':'SD', tennessee:'TN', texas:'TX', utah:'UT', vermont:'VT',
  virginia:'VA', washington:'WA', 'west virginia':'WV', wisconsin:'WI', wyoming:'WY',
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const normalizeState = (v: string) => {
  const t = v.trim();
  if (t.length === 2) return t.toUpperCase();
  return US_STATES[t.toLowerCase()] || t.slice(0, 2).toUpperCase();
};

const parseAddress = (raw: string) => {
  const result = { address: '', city: '', state: '', zip: '' };
  if (!raw) return result;
  const parts = raw.split(',').map((p) => p.trim()).filter(Boolean);
  let last = parts[parts.length - 1] || '';
  const zipMatch = last.match(/\b\d{5}\b/);
  if (zipMatch) {
    result.zip = zipMatch[0];
    last = last.replace(zipMatch[0], '').trim();
    if (last) parts[parts.length - 1] = last; else parts.pop();
  }
  if (parts.length >= 3) {
    result.state   = normalizeState(parts[parts.length - 1]);
    result.city    = parts[parts.length - 2];
    result.address = parts.slice(0, parts.length - 2).join(', ');
  } else if (parts.length === 2) {
    result.state = normalizeState(parts[1]);
    result.city  = parts[0];
  } else if (parts.length === 1) {
    const s = parts[0];
    if (US_STATES[s.toLowerCase()] || s.length === 2) result.state = normalizeState(s);
    else result.address = s;
  }
  return result;
};

const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const isValidPhone  = (v: string) => v.replace(/\D/g, '').length >= 10;

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------
const Field: React.FC<{ label: string; required?: boolean; children: React.ReactNode }> = ({
  label, required, children,
}) => (
  <div>
    <label className="block text-[13px] font-semibold text-gray-700 mb-1">
      {label}{required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
    {children}
  </div>
);

const inputCls = (err?: string) =>
  `w-full h-[40px] border rounded-lg px-3 text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-[14px] ${err ? 'border-red-400' : 'border-gray-300'}`;

const selectCls =
  'w-full h-[40px] border border-gray-300 rounded-lg px-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-[14px] appearance-none bg-white cursor-pointer';

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export const HomeValueForm: React.FC<{ onBack?: () => void }> = ({ onBack }) => {
  const router = useRouter();
  const { location, setLocation, propertyType: storedType, beds, baths, halfBaths, livingAreaSqft, lotSize, lotUnit } =
    usePropertyStore();

  // address block
  const [address,      setAddress]      = useState('');
  const [city,         setCity]         = useState('');
  const [state,        setState]        = useState('');
  const [zip,          setZip]          = useState('');
  // personal
  const [firstName,    setFirstName]    = useState('');
  const [lastName,     setLastName]     = useState('');
  const [email,        setEmail]        = useState('');
  const [phone,        setPhone]        = useState('');
  // property
  const [propertyType, setPropertyType] = useState('');
  const [timeline,     setTimeline]     = useState('');
  const [slider,       setSlider]       = useState(2); // $350K–$500K default
  // form state
  const [errors,       setErrors]       = useState<{ email?: string; phone?: string }>({});
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [notRobot,     setNotRobot]     = useState(false);
  const [submitting,   setSubmitting]   = useState(false);
  const [fitScale,     setFitScale]     = useState(1);
  const fitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.body.style.overflow;
    const lockIfDesktop = () => {
      document.body.style.overflow = window.innerWidth >= 768 ? 'hidden' : previous;
    };
    lockIfDesktop();
    window.addEventListener('resize', lockIfDesktop);
    return () => {
      window.removeEventListener('resize', lockIfDesktop);
      document.body.style.overflow = previous;
    };
  }, []);

  useLayoutEffect(() => {
    const fit = () => {
      const el = fitRef.current;
      if (!el) return;
      if (window.innerWidth < 768) {
        setFitScale(1);
        return;
      }
      const previous = el.style.transform;
      el.style.transform = 'none';
      const needed = el.getBoundingClientRect().height;
      el.style.transform = previous;
      const available = window.innerHeight;
      const next = needed > available + 1 ? Math.max(0.72, (available - 10) / needed) : 1;
      setFitScale(Number(next.toFixed(3)));
    };
    fit();
    const raf = requestAnimationFrame(fit);
    const t1 = window.setTimeout(fit, 80);
    const t2 = window.setTimeout(fit, 320);
    window.addEventListener('resize', fit);
    window.visualViewport?.addEventListener('resize', fit);
    document.fonts?.ready.then(fit).catch(() => undefined);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener('resize', fit);
      window.visualViewport?.removeEventListener('resize', fit);
    };
  }, []);

  // Pre-fill from the shared store (set by the Home Facts step / Hero search),
  // falling back to the ?address= query param for legacy direct links.
  useEffect(() => {
    if (location) {
      setAddress(location.street || '');
      setCity(location.city || '');
      setState(location.state || '');
      setZip(location.zip || '');
      if (storedType) setPropertyType(storedType);
      return;
    }
    const raw = new URLSearchParams(window.location.search).get('address') || '';
    if (raw) {
      const p = parseAddress(raw);
      setAddress(p.address || raw);
      setCity(p.city);
      setState(p.state);
      setZip(p.zip);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location, storedType]);

  const handleLocationSelect = (result: LocationResult) => {
    setLocation(result);
    setAddress(result.street);
    setCity(result.city);
    setState(result.state);
    setZip(result.zip);
  };

  const handleEmailChange = (v: string) => {
    setEmail(v.slice(0, 100));
    setErrors((e) => ({ ...e, email: v && !isValidEmail(v) ? 'Enter a valid email' : undefined }));
  };

  const handlePhoneChange = (v: string) => {
    const cleaned = v.replace(/[^\d\s\-()+]/g, '').slice(0, 20);
    setPhone(cleaned);
    setErrors((e) => ({ ...e, phone: cleaned && !isValidPhone(cleaned) ? 'Enter a valid phone' : undefined }));
  };

  const canSubmit =
    address.trim() && city.trim() && state.trim() && zip.trim() &&
    firstName.trim() && lastName.trim() &&
    isValidEmail(email) && isValidPhone(phone) &&
    !errors.email && !errors.phone &&
    agreeToTerms && notRobot;

  const handleSubmit = async () => {
    if (!canSubmit || submitting) return;
    setSubmitting(true);
    try {
      const payload = {
        buyOrSell: 'sell',
        address: [address, city, state, zip].filter(Boolean).join(', '),
        firstName, lastName, email, phone,
        propertyType, timeline,
        priceRange: HOME_VALUE_STEPS[slider].value,
        // Exact geocoded location + home facts captured in the Home Facts step
        latitude: location?.lat,
        longitude: location?.lng,
        placeId: location?.placeId,
        beds, baths, halfBaths,
        livingAreaSqft,
        lotSize: lotSize ? `${lotSize} ${lotUnit}` : '',
        submittedAt: new Date().toISOString(),
      };
      // Routes to /sendmail.php on the static GoDaddy build, /api/submit-lead in dev.
      await submitLead(payload);
      router.push('/thank-you');
    } catch {
      router.push('/thank-you');
    } finally {
      setSubmitting(false);
    }
  };

  const sliderPercent = (slider / (HOME_VALUE_STEPS.length - 1)) * 100;

  return (
    <section
      className="relative min-h-[100dvh] md:h-[100dvh] md:max-h-[100dvh] overflow-y-auto md:overflow-hidden flex flex-col"
      style={{ background: 'linear-gradient(135deg, #1a6fc4 0%, #2563eb 40%, #1e40af 100%)' }}
    >
      {/* Faint background house image */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div
        ref={fitRef}
        className="relative z-10 flex flex-col"
        style={{
          transform: fitScale < 1 ? `scale(${fitScale})` : undefined,
          transformOrigin: 'top center',
        }}
      >
      {/* Back link */}
      <div className="relative z-10 px-4 pt-3 pb-1 shrink-0">
        {onBack ? (
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Previous
          </button>
        ) : (
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Previous
          </Link>
        )}
      </div>

      {/* Page content */}
      <div className="relative z-10 flex items-start justify-center px-4 pb-3">
        <div className="w-full max-w-2xl flex flex-col">

          {/* Heading */}
          <h1 className="text-center text-[1.65rem] md:text-[2rem] leading-tight font-extrabold text-white mb-1 drop-shadow shrink-0">
            Perfect! We found top agents in your area.
          </h1>
          <p className="text-center text-base text-white/90 mb-2 shrink-0">
            Ready to save thousands with <span className="font-bold">HomeMine</span>?
          </p>

          {/* Feature badges */}
          <div className="flex flex-wrap justify-center gap-2 mb-3 shrink-0">
            <div className="flex items-center gap-2 bg-white/15 backdrop-blur border border-white/30 rounded-full px-3 py-1.5 text-white text-sm font-medium">
              <svg className="w-4 h-4 text-yellow-300 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Sell for 1.5% commission
            </div>
            <div className="flex items-center gap-2 bg-white/15 backdrop-blur border border-white/30 rounded-full px-3 py-1.5 text-white text-sm font-medium">
              <svg className="w-4 h-4 text-green-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Free with no obligation
            </div>
          </div>

          {/* Form card */}
          <div className="bg-white rounded-2xl shadow-2xl p-4 md:px-5 md:py-4 min-h-0 lg:overflow-visible overflow-y-auto">
            <p className="text-sm text-gray-500 text-center mb-3">
              Enter your zip code and we'll hand-pick top agents near you.<br />
              It's free and there's no obligation.
            </p>

            {/* Row 1 — Address (Google Places autocomplete — pins the exact, geocoded address) */}
            <div className="mb-2.5">
              <Field label="Property Address" required>
                <LocationSearch
                  variant="panel"
                  compact
                  placeholder="Enter your property address"
                  defaultValue={[address, city, state, zip].filter(Boolean).join(', ')}
                  onSelect={handleLocationSelect}
                  enableGeolocation
                />
              </Field>
            </div>

            {/* Row 2 — Name + Email + Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-2.5">
              <Field label="First Name" required>
                <input
                  type="text"
                  placeholder="First Name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value.replace(/[^a-zA-Z\s\-']/g, '').slice(0, 25))}
                  className={inputCls()}
                />
              </Field>
              <Field label="Last Name" required>
                <input
                  type="text"
                  placeholder="Last Name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value.replace(/[^a-zA-Z\s\-']/g, '').slice(0, 25))}
                  className={inputCls()}
                />
              </Field>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-2.5">
              <Field label="Email Address" required>
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  className={inputCls(errors.email)}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </Field>
              <Field label="Phone Number" required>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  className={inputCls(errors.phone)}
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </Field>
            </div>

            {/* Row 3 — Property Type + Timeline */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3">
              <Field label="Property Type">
                <div className="relative">
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className={selectCls}
                  >
                    <option value="">Select…</option>
                    {PROPERTY_TYPES.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                  <svg className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </Field>
              <Field label="Timeline to Sell">
                <div className="relative">
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className={selectCls}
                  >
                    <option value="">Select…</option>
                    {TIMELINES.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                  <svg className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </Field>
            </div>

            {/* Estimated Home Value Slider */}
            <div className="mb-3 bg-blue-50 rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-gray-700">Estimated Home Value<span className="text-red-500 ml-0.5">*</span></span>
                <span className="text-sm font-bold text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
                  {HOME_VALUE_STEPS[slider].label}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={HOME_VALUE_STEPS.length - 1}
                step={1}
                value={slider}
                onChange={(e) => setSlider(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #f59e0b 0%, #f59e0b ${sliderPercent}%, #d1d5db ${sliderPercent}%, #d1d5db 100%)`,
                }}
              />
              <div className="flex justify-between mt-2">
                <span className="text-xs text-gray-400">{HOME_VALUE_STEPS[0].label}</span>
                <span className="text-xs text-gray-400">{HOME_VALUE_STEPS[HOME_VALUE_STEPS.length - 1].label}</span>
              </div>
            </div>

            {/* Terms checkbox */}
            <div className="flex items-start gap-3 mb-2.5">
              <input
                type="checkbox"
                id="agree"
                checked={agreeToTerms}
                onChange={(e) => setAgreeToTerms(e.target.checked)}
                className="mt-0.5 w-4 h-4 flex-shrink-0 cursor-pointer"
              />
              <label htmlFor="agree" className="text-xs text-gray-500 leading-relaxed cursor-pointer">
                I agree to be contacted by HomeMine and partner agents via call, email, and text for
                real estate services. To opt out, reply &apos;stop&apos; at any time.{' '}
                Message and data rates may apply.{' '}
                <Link href="/privacy" className="underline hover:text-gray-700">Privacy Policy</Link>
              </label>
            </div>

            {/* Not a robot */}
            <div className="mb-3">
              <label className="inline-flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={notRobot}
                  onChange={(e) => setNotRobot(e.target.checked)}
                  className="w-5 h-5 cursor-pointer"
                />
                <span className="text-sm text-gray-700 font-medium">I&apos;m not a robot</span>
                <svg className="w-8 h-8 text-gray-300 ml-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" opacity="0.4" />
                </svg>
              </label>
            </div>

            {/* Submit */}
            <button
              onClick={handleSubmit}
              disabled={!canSubmit || submitting}
              className="w-full h-[44px] bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold text-base rounded-xl transition-all shadow-lg hover:shadow-orange-400/40"
            >
              {submitting ? 'Finding your agents…' : 'View Agents →'}
            </button>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default HomeValueForm;
