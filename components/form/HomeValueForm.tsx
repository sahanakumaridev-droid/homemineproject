'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';

// Full US state-name -> 2-letter code lookup.
// Used to normalize the State field (e.g. "California" -> "CA") and to
// parse the ?address= query param coming from the Hero search.
const US_STATES: Record<string, string> = {
  alabama: 'AL', alaska: 'AK', arizona: 'AZ', arkansas: 'AR', california: 'CA',
  colorado: 'CO', connecticut: 'CT', delaware: 'DE', florida: 'FL', georgia: 'GA',
  hawaii: 'HI', idaho: 'ID', illinois: 'IL', indiana: 'IN', iowa: 'IA',
  kansas: 'KS', kentucky: 'KY', louisiana: 'LA', maine: 'ME', maryland: 'MD',
  massachusetts: 'MA', michigan: 'MI', minnesota: 'MN', mississippi: 'MS', missouri: 'MO',
  montana: 'MT', nebraska: 'NE', nevada: 'NV', 'new hampshire': 'NH', 'new jersey': 'NJ',
  'new mexico': 'NM', 'new york': 'NY', 'north carolina': 'NC', 'north dakota': 'ND', ohio: 'OH',
  oklahoma: 'OK', oregon: 'OR', pennsylvania: 'PA', 'rhode island': 'RI', 'south carolina': 'SC',
  'south dakota': 'SD', tennessee: 'TN', texas: 'TX', utah: 'UT', vermont: 'VT',
  virginia: 'VA', washington: 'WA', 'west virginia': 'WV', wisconsin: 'WI', wyoming: 'WY',
};

const normalizeState = (value: string): string => {
  const v = value.trim();
  if (v.length === 2) return v.toUpperCase();
  return US_STATES[v.toLowerCase()] || v.slice(0, 2).toUpperCase();
};

interface ParsedAddress {
  address: string;
  city: string;
  state: string;
  zip: string;
}

// Best-effort split of a free-form address string into its parts.
const parseAddress = (raw: string): ParsedAddress => {
  const result: ParsedAddress = { address: '', city: '', state: '', zip: '' };
  if (!raw) return result;

  const parts = raw.split(',').map((p) => p.trim()).filter(Boolean);
  if (parts.length === 0) return result;

  // Pull a 5-digit ZIP out of the last segment if present.
  let last = parts[parts.length - 1];
  const zipMatch = last.match(/\b\d{5}\b/);
  if (zipMatch) {
    result.zip = zipMatch[0];
    last = last.replace(zipMatch[0], '').trim();
    if (last) parts[parts.length - 1] = last;
    else parts.pop();
  }

  if (parts.length >= 3) {
    result.state = normalizeState(parts[parts.length - 1]);
    result.city = parts[parts.length - 2];
    result.address = parts.slice(0, parts.length - 2).join(', ');
  } else if (parts.length === 2) {
    result.state = normalizeState(parts[1]);
    result.city = parts[0];
  } else if (parts.length === 1) {
    const single = parts[0];
    if (US_STATES[single.toLowerCase()] || single.length === 2) {
      result.state = normalizeState(single);
    } else {
      result.address = single;
    }
  }

  return result;
};

interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
}

const labelClass =
  'bg-yellow-400 text-gray-900 font-semibold text-sm px-3 py-3 flex items-center whitespace-nowrap';
const inputClass =
  'flex-1 min-w-0 px-3 py-3 text-gray-800 bg-white focus:outline-none';
const fieldClass =
  'flex items-stretch rounded-md overflow-hidden shadow-md bg-white';

const SelectField: React.FC<SelectFieldProps> = ({ label, value, onChange, options }) => (
  <div className={fieldClass}>
    <label className={labelClass}>{label}</label>
    <div className="relative flex-1 min-w-0">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full h-full pl-3 pr-9 py-3 bg-white appearance-none cursor-pointer focus:outline-none ${
          value ? 'text-gray-800' : 'text-gray-400'
        }`}
      >
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o.value} value={o.value} className="text-gray-800">
            {o.label}
          </option>
        ))}
      </select>
      <svg
        className="w-5 h-5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </div>
);

interface HomeValueFormData {
  buyOrSell: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  propertyType?: string;
  priceRange?: string;
  timeline?: string;
  agreeToTerms?: boolean;
}

const PROPERTY_TYPES: SelectOption[] = [
  { value: 'single-family', label: 'Single Family' },
  { value: 'multifamily', label: 'Multifamily' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'condominium', label: 'Condominium' },
  { value: 'townhouse', label: 'Town House' },
  { value: 'land', label: 'Land' },
];

const PRICE_RANGES: SelectOption[] = [
  { value: '150k-less', label: '$150K or less' },
  { value: '150k-350k', label: '$150K to $350K' },
  { value: '350k-500k', label: '$350K to $500K' },
  { value: '500k-750k', label: '$500K to $750K' },
  { value: '750k-1m', label: '$750K to $1M' },
  { value: '1m-more', label: '$1M or more' },
];

const TIMELINES: SelectOption[] = [
  { value: 'asap', label: 'ASAP' },
  { value: '1-3months', label: '1 to 3 Months' },
  { value: '3-6months', label: '3 to 6 Months' },
  { value: '6-12months', label: '6 to 12 Months' },
  { value: '12+months', label: 'More than 12 Months' },
];

export const HomeValueForm: React.FC = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<HomeValueFormData>({ buyOrSell: 'sell' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notRobot, setNotRobot] = useState(false);

  // Prefill from the ?address= query param (set by the Hero search box).
  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get('address') || '';
    if (raw) {
      const parsed = parseAddress(raw);
      setFormData((prev) => ({
        ...prev,
        address: parsed.address || raw,
        city: parsed.city || prev.city,
        state: parsed.state || prev.state,
        zip: parsed.zip || prev.zip,
      }));
    }
  }, []);

  const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const isValidPhone = (value: string) => value.replace(/\D/g, '').length >= 10;

  const updateField = (fields: Partial<HomeValueFormData>) => {
    setFormData((prev) => ({ ...prev, ...fields }));
  };

  const isValid =
    !!formData.address &&
    !!formData.city &&
    !!formData.state &&
    !!formData.zip &&
    !!formData.firstName &&
    !!formData.lastName &&
    !!formData.email &&
    !!formData.phone &&
    !!formData.agreeToTerms &&
    notRobot &&
    isValidEmail(formData.email || '') &&
    isValidPhone(formData.phone || '') &&
    Object.keys(errors).length === 0;

  const handleSubmit = async () => {
    if (isSubmitting || !isValid) return;
    setIsSubmitting(true);
    try {
      const combinedAddress = [formData.address, formData.city, formData.state, formData.zip]
        .filter(Boolean)
        .join(', ');
      const payload = {
        ...formData,
        address: combinedAddress,
        submittedAt: new Date().toISOString(),
      };
      const isLocal =
        window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      const response = await fetch(isLocal ? '/api/submit-buyer-lead' : '/sendmail.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Submission failed');
      }
      router.push('/thank-you');
    } catch (err) {
      alert('There was an error submitting your form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEmailChange = (raw: string) => {
    const value = raw.slice(0, 100);
    updateField({ email: value });
    if (value && !isValidEmail(value)) {
      setErrors({ ...errors, email: 'Invalid email' });
    } else {
      const next = { ...errors };
      delete next.email;
      setErrors(next);
    }
  };

  const handlePhoneChange = (raw: string) => {
    const value = raw.replace(/[^\d\s\-()]/g, '').slice(0, 20);
    updateField({ phone: value });
    if (value && !isValidPhone(value)) {
      setErrors({ ...errors, phone: 'Invalid phone' });
    } else {
      const next = { ...errors };
      delete next.phone;
      setErrors(next);
    }
  };

  return (
    <section className="relative min-h-screen">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1920&q=80"
          alt="American family home"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="relative z-10 p-6 flex items-center justify-between">
        <Logo size="lg" />
        <Link href="/">
          <button className="px-5 py-2.5 bg-white/90 hover:bg-white text-gray-700 font-semibold rounded-lg transition-all flex items-center gap-2 shadow-sm">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            <span>Back to Home</span>
          </button>
        </Link>
      </div>

      <div className="relative z-10 px-4 pb-16 pt-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-center text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg mb-4">
            WHAT IS YOUR HOME WORTH?
          </h1>
          <p className="text-center text-xl md:text-3xl text-white/90 font-light mb-10">
            Get an expert analysis of your home&apos;s value in today&apos;s market
          </p>

          {/* Row 1: Street Address / City / State / Zip */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-3">
            <div className="md:col-span-5">
              <div className={fieldClass}>
                <label className={labelClass}>
                  Street Address<span className="text-red-600 ml-0.5">*</span>
                </label>
                <input
                  type="text"
                  value={formData.address || ''}
                  onChange={(e) => updateField({ address: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
            <div className="md:col-span-3">
              <div className={fieldClass}>
                <label className={labelClass}>
                  City<span className="text-red-600 ml-0.5">*</span>
                </label>
                <input
                  type="text"
                  value={formData.city || ''}
                  onChange={(e) => updateField({ city: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
            <div className="md:col-span-2">
              <div className={fieldClass}>
                <label className={labelClass}>
                  State<span className="text-red-600 ml-0.5">*</span>
                </label>
                <input
                  type="text"
                  value={formData.state || ''}
                  onChange={(e) =>
                    updateField({ state: e.target.value.toUpperCase().slice(0, 2) })
                  }
                  maxLength={2}
                  className={`${inputClass} uppercase`}
                />
              </div>
            </div>
            <div className="md:col-span-2">
              <div className={fieldClass}>
                <label className={labelClass}>
                  Zip<span className="text-red-600 ml-0.5">*</span>
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={formData.zip || ''}
                  onChange={(e) =>
                    updateField({ zip: e.target.value.replace(/\D/g, '').slice(0, 5) })
                  }
                  maxLength={5}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Row 2: First Name / Last Name / Email / Phone */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-3">
            <div className="md:col-span-3">
              <div className={fieldClass}>
                <label className={labelClass}>
                  First Name<span className="text-red-600 ml-0.5">*</span>
                </label>
                <input
                  type="text"
                  value={formData.firstName || ''}
                  onChange={(e) =>
                    updateField({
                      firstName: e.target.value.replace(/[^a-zA-Z\s\-']/g, '').slice(0, 25),
                    })
                  }
                  maxLength={25}
                  className={inputClass}
                />
              </div>
            </div>
            <div className="md:col-span-3">
              <div className={fieldClass}>
                <label className={labelClass}>
                  Last Name<span className="text-red-600 ml-0.5">*</span>
                </label>
                <input
                  type="text"
                  value={formData.lastName || ''}
                  onChange={(e) =>
                    updateField({
                      lastName: e.target.value.replace(/[^a-zA-Z\s\-']/g, '').slice(0, 25),
                    })
                  }
                  maxLength={25}
                  className={inputClass}
                />
              </div>
            </div>
            <div className="md:col-span-4">
              <div className={fieldClass}>
                <label className={labelClass}>
                  Email<span className="text-red-600 ml-0.5">*</span>
                </label>
                <input
                  type="email"
                  value={formData.email || ''}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  maxLength={100}
                  className={inputClass}
                />
              </div>
            </div>
            <div className="md:col-span-2">
              <div className={fieldClass}>
                <label className={labelClass}>Phone</label>
                <input
                  type="tel"
                  value={formData.phone || ''}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  maxLength={20}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Row 3: Property Type / Estimated Value / Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
            <SelectField
              label="Property Type"
              value={formData.propertyType || ''}
              onChange={(value) => updateField({ propertyType: value })}
              options={PROPERTY_TYPES}
            />
            <SelectField
              label="Estimated Value"
              value={formData.priceRange || ''}
              onChange={(value) => updateField({ priceRange: value })}
              options={PRICE_RANGES}
            />
            <SelectField
              label="Timeline"
              value={formData.timeline || ''}
              onChange={(value) => updateField({ timeline: value })}
              options={TIMELINES}
            />
          </div>

          <p className="text-white text-sm mb-4">
            <span className="text-red-500">*</span> required fields.
          </p>

          <div className="flex items-start gap-3 mb-6 max-w-5xl">
            <input
              type="checkbox"
              checked={formData.agreeToTerms || false}
              onChange={(e) => updateField({ agreeToTerms: e.target.checked })}
              className="mt-1 w-5 h-5 flex-shrink-0"
            />
            <label className="text-white/90 text-sm leading-relaxed">
              I agree to be contacted by HomeMine and partner agents via call, email, and text for
              real estate services. To opt out, you can reply &apos;stop&apos; at any time or reply
              &apos;help&apos; for assistance. You can also click the unsubscribe link in the emails.
              Message and data rates may apply. Message frequency may vary.{' '}
              <Link href="/privacy" className="underline hover:text-white">
                Privacy Policy
              </Link>
            </label>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <label className="flex items-center gap-3 bg-white rounded-md shadow-md px-4 py-3 cursor-pointer select-none w-[300px]">
              <input
                type="checkbox"
                checked={notRobot}
                onChange={(e) => setNotRobot(e.target.checked)}
                className="w-7 h-7"
              />
              <span className="text-gray-700 text-sm flex-1">I&apos;m not a robot</span>
              <svg className="w-9 h-9 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"
                  opacity="0.3"
                />
              </svg>
            </label>
            <button
              onClick={handleSubmit}
              disabled={!isValid || isSubmitting}
              className="px-10 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-md transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              {isSubmitting ? 'Submitting…' : 'Submit'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeValueForm;
