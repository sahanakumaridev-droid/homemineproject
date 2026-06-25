'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  loadGoogleMaps,
  getPredictions,
  resolvePlace,
  newSessionToken,
  type Prediction,
  type LocationResult,
} from '@/lib/places';

interface LocationSearchProps {
  /** Called with the fully geocoded result (exact lat/lng + address parts). */
  onSelect: (result: LocationResult) => void;
  placeholder?: string;
  autoFocus?: boolean;
  /** Visual treatment. `hero` is large/rounded for the landing search; `panel` is a standard field. */
  variant?: 'hero' | 'panel';
  /** Initial text to show in the field. */
  defaultValue?: string;
  /** Show the "use my current location" button. */
  enableGeolocation?: boolean;
}

// Distinct icon per prediction granularity — mirrors how beycome differentiates
// a precise address from a city or ZIP.
function PredictionIcon({ types }: { types: string[] }) {
  const isZip = types.includes('postal_code');
  const isCity = types.includes('locality') || types.includes('postal_town');

  if (isZip) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 9h18" strokeLinecap="round" />
      </svg>
    );
  }
  if (isCity) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V7l7-4 7 4v14M9 9h.01M9 13h.01M9 17h.01M15 9h.01M15 13h.01M15 17h.01" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

// Render the description with the query-matched ranges in bold (beycome-style).
function Highlight({ text, matches }: { text: string; matches: { offset: number; length: number }[] }) {
  if (!matches?.length) return <>{text}</>;
  const sorted = [...matches].sort((a, b) => a.offset - b.offset);
  const parts: React.ReactNode[] = [];
  let cursor = 0;
  sorted.forEach((m, idx) => {
    if (m.offset > cursor) parts.push(text.slice(cursor, m.offset));
    parts.push(
      <span key={idx} className="font-bold text-gray-900">
        {text.slice(m.offset, m.offset + m.length)}
      </span>
    );
    cursor = m.offset + m.length;
  });
  if (cursor < text.length) parts.push(text.slice(cursor));
  return <>{parts}</>;
}

export const LocationSearch: React.FC<LocationSearchProps> = ({
  onSelect,
  placeholder = 'Enter address, city, or ZIP code',
  autoFocus = false,
  variant = 'panel',
  defaultValue = '',
  enableGeolocation = true,
}) => {
  const [value, setValue] = useState(defaultValue);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resolving, setResolving] = useState(false);
  const [locating, setLocating] = useState(false);
  const [active, setActive] = useState(-1);
  const [error, setError] = useState('');

  const sessionToken = useRef<any>(null);
  const debounce = useRef<ReturnType<typeof setTimeout>>();
  const wrapRef = useRef<HTMLDivElement>(null);

  // Warm up Maps + open the first autocomplete session.
  // Silently ignore failures here — the key may not be configured on this
  // deployment. Errors are shown only when the user actively interacts.
  useEffect(() => {
    loadGoogleMaps()
      .then(() => {
        sessionToken.current = newSessionToken();
      })
      .catch(() => {});
  }, []);

  // Debounced predictions.
  useEffect(() => {
    if (value.trim().length < 2) {
      setPredictions([]);
      setOpen(false);
      setLoading(false);
      return;
    }
    setLoading(true);
    if (debounce.current) clearTimeout(debounce.current);
    debounce.current = setTimeout(async () => {
      const results = await getPredictions(value, sessionToken.current);
      setPredictions(results);
      setOpen(results.length > 0);
      setActive(-1);
      setLoading(false);
    }, 250);

    return () => {
      if (debounce.current) clearTimeout(debounce.current);
    };
  }, [value]);

  // Close on outside click.
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const choose = useCallback(
    async (p: Prediction) => {
      setValue(p.description);
      setOpen(false);
      setPredictions([]);
      setResolving(true);
      setError('');
      try {
        const result = await resolvePlace(p.placeId, sessionToken.current);
        // A selection closes the billing session; start a fresh one.
        sessionToken.current = newSessionToken();
        if (result) onSelect(result);
        else setError("Couldn't pinpoint that location. Try another.");
      } catch {
        setError("Couldn't pinpoint that location. Try another.");
      } finally {
        setResolving(false);
      }
    },
    [onSelect]
  );

  const useMyLocation = useCallback(() => {
    if (!navigator.geolocation) return;
    setLocating(true);
    setError('');
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
          const res = await fetch(
            `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${key}`
          );
          const data = await res.json();
          const top = data.results?.[0];
          if (top) {
            setValue(top.formatted_address);
            // Resolve through Place Details for a consistent shape.
            const result = await resolvePlace(top.place_id, sessionToken.current);
            sessionToken.current = newSessionToken();
            if (result) onSelect(result);
          }
        } catch {
          setError("Couldn't detect your location.");
        } finally {
          setLocating(false);
        }
      },
      () => {
        setLocating(false);
        setError('Location access was blocked.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, [onSelect]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open || predictions.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => (i + 1) % predictions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (i - 1 + predictions.length) % predictions.length);
    } else if (e.key === 'Enter' && active >= 0) {
      e.preventDefault();
      choose(predictions[active]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  const isHero = variant === 'hero';

  const fieldCls = isHero
    ? 'w-full h-14 pl-12 pr-12 text-[15px] text-gray-800 placeholder:text-gray-400 bg-white rounded-2xl shadow-2xl border border-gray-100 focus:outline-none focus:ring-4 focus:ring-primary-500/30 focus:border-primary-400 transition'
    : 'w-full h-12 pl-11 pr-11 text-sm text-gray-800 placeholder:text-gray-400 bg-white rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition';

  return (
    <div ref={wrapRef} className="relative w-full">
      {/* Leading pin icon */}
      <div className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 ${isHero ? 'w-5 h-5' : 'w-4 h-4'}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={onKeyDown}
        onFocus={() => predictions.length > 0 && setOpen(true)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        autoComplete="off"
        aria-label="Search by address, city, or ZIP code"
        className={fieldCls}
      />

      {/* Trailing control: spinner while resolving, else geolocation button */}
      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
        {loading || resolving ? (
          <svg className={`animate-spin text-primary-500 ${isHero ? 'w-5 h-5' : 'w-4 h-4'}`} viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-20" />
            <path d="M22 12a10 10 0 00-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
        ) : enableGeolocation ? (
          <button
            type="button"
            onClick={useMyLocation}
            disabled={locating}
            title="Use my current location"
            className="flex items-center justify-center w-8 h-8 rounded-full text-primary-600 hover:bg-primary-50 transition"
          >
            {locating ? (
              <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-20" />
                <path d="M22 12a10 10 0 00-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <circle cx="12" cy="12" r="3" />
                <path strokeLinecap="round" d="M12 2v3M12 19v3M2 12h3M19 12h3" />
              </svg>
            )}
          </button>
        ) : null}
      </div>

      {/* Predictions dropdown */}
      {open && predictions.length > 0 && (
        <ul
          role="listbox"
          className="absolute z-[60] left-0 right-0 mt-2 bg-white border border-gray-100 rounded-2xl shadow-2xl overflow-hidden max-h-[22rem] overflow-y-auto"
        >
          {predictions.map((p, i) => (
            <li key={p.placeId} role="option" aria-selected={i === active}>
              <button
                type="button"
                onClick={() => choose(p)}
                onMouseEnter={() => setActive(i)}
                className={`w-full flex items-start gap-3 px-4 py-3 text-left transition border-b border-gray-50 last:border-0 ${
                  i === active ? 'bg-primary-50' : 'hover:bg-gray-50'
                }`}
              >
                <span className="flex-shrink-0 mt-0.5 w-9 h-9 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center [&>svg]:w-4 [&>svg]:h-4">
                  <PredictionIcon types={p.types} />
                </span>
                <span className="min-w-0 flex-1 text-gray-500 truncate">
                  <Highlight text={p.description} matches={p.matches} />
                </span>
              </button>
            </li>
          ))}
          <li className="px-4 py-2 text-[13px] text-gray-400 bg-gray-50/80 flex items-center justify-between">
            <span>Address, city &amp; ZIP — exact location pinned</span>
            <span>Powered by Google</span>
          </li>
        </ul>
      )}

      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default LocationSearch;
