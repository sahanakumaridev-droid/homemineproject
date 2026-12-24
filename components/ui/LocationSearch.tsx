'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  loadGoogleMaps,
  getPredictions,
  resolvePlace,
  newSessionToken,
  type Prediction,
  type LocationResult,
} from '@/lib/places';
import { searchAddress, type AddressResult } from '@/lib/geocoding';

interface LocationSearchProps {
  onSelect: (result: LocationResult) => void;
  /** Called on every keystroke so parent can track raw typed text as fallback. */
  onTextChange?: (text: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
  variant?: 'hero' | 'panel';
  defaultValue?: string;
  enableGeolocation?: boolean;
  compact?: boolean;
}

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

function nominatimToLocationResult(r: AddressResult): LocationResult {
  return {
    formatted: r.formatted,
    placeId: '',
    street: r.street || '',
    city: r.city || '',
    state: r.state || '',
    zip: r.zipCode || '',
    country: r.country || 'US',
    lat: r.latitude || 0,
    lng: r.longitude || 0,
    kind: r.street ? 'address' : r.zipCode ? 'zip' : 'city',
  };
}

export const LocationSearch: React.FC<LocationSearchProps> = ({
  onSelect,
  onTextChange,
  placeholder = 'Enter address, city, or ZIP code',
  autoFocus = false,
  variant = 'panel',
  defaultValue = '',
  enableGeolocation = true,
  compact = false,
}) => {
  const [value, setValue] = useState(defaultValue);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resolving, setResolving] = useState(false);
  const [locating, setLocating] = useState(false);
  const [active, setActive] = useState(-1);
  const [error, setError] = useState('');
  const [usingFallback, setUsingFallback] = useState(false);
  const [selectionLock, setSelectionLock] = useState('');

  // Prefill when the parent hydrates an address after first paint.
  // Ignore later defaultValue changes so typing is not overwritten.
  useEffect(() => {
    if (!defaultValue) return;
    setValue((current) => current || defaultValue);
  }, [defaultValue]);

  const sessionToken = useRef<any>(null);
  const debounce = useRef<ReturnType<typeof setTimeout>>();
  const wrapRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [menuBox, setMenuBox] = useState<{ top: number; left: number; width: number; maxHeight: number } | null>(null);
  // Stores Nominatim results keyed by their fake placeId so we can resolve on select
  const fallbackData = useRef<Record<string, LocationResult>>({});

  // Warm up Maps. If key isn't configured, silently switch to free fallback.
  useEffect(() => {
    loadGoogleMaps()
      .then(() => { sessionToken.current = newSessionToken(); })
      .catch(() => { setUsingFallback(true); });
  }, []);

  // Debounced predictions — Google Maps when available, Nominatim otherwise.
  useEffect(() => {
    if (selectionLock && value === selectionLock) {
      setPredictions([]);
      setOpen(false);
      setLoading(false);
      return;
    }
    if (value.trim().length < 2) {
      setPredictions([]);
      setOpen(false);
      setLoading(false);
      return;
    }
    setLoading(true);
    if (debounce.current) clearTimeout(debounce.current);
    let cancelled = false;
    debounce.current = setTimeout(async () => {
      if (!usingFallback) {
        const results = await getPredictions(value, sessionToken.current);
        if (cancelled) return;
        if (results.length > 0) {
          setPredictions(results);
          setOpen(true);
          setActive(-1);
          setLoading(false);
          return;
        }
        // Google returned nothing — try fallback once
      }
      // Nominatim fallback
      try {
        const raw = await searchAddress(value, { country: 'us' });
        if (cancelled) return;
        fallbackData.current = {};
        const converted: Prediction[] = raw.map((r, i) => {
          const fakeId = `nominatim-${i}`;
          fallbackData.current[fakeId] = nominatimToLocationResult(r);
          const parts = r.formatted.split(',');
          return {
            description: r.formatted,
            placeId: fakeId,
            primary: parts[0]?.trim() || r.formatted,
            secondary: parts.slice(1).join(',').trim(),
            types: r.zipCode && !r.street ? ['postal_code'] : r.street ? [] : ['locality'],
            matches: [],
          };
        });
        setPredictions(converted);
        setOpen(converted.length > 0);
        setActive(-1);
      } catch {
        if (cancelled) return;
        setPredictions([]);
        setOpen(false);
      }
      if (!cancelled) setLoading(false);
    }, 300);

    return () => {
      cancelled = true;
      if (debounce.current) clearTimeout(debounce.current);
    };
  }, [value, usingFallback, selectionLock]);

  const placeMenu = useCallback(() => {
    const field = wrapRef.current;
    if (!field) return;
    const rect = field.getBoundingClientRect();
    const width = Math.min(rect.width, window.innerWidth - 16);
    const left = Math.min(Math.max(8, rect.left), window.innerWidth - width - 8);
    const gap = 8;
    const spaceBelow = window.innerHeight - rect.bottom - gap - 12;
    const spaceAbove = rect.top - gap - 12;
    const openUp = spaceBelow < 180 && spaceAbove > spaceBelow;
    const maxHeight = Math.max(140, Math.min(352, openUp ? spaceAbove : spaceBelow));
    const top = openUp ? Math.max(8, rect.top - gap - maxHeight) : rect.bottom + gap;
    setMenuBox({ top, left, width, maxHeight });
  }, []);

  // Keep the suggestion list pinned to the field, including while the page scrolls.
  useEffect(() => {
    if (!open) {
      setMenuBox(null);
      return;
    }
    placeMenu();
    window.addEventListener('resize', placeMenu);
    window.addEventListener('scroll', placeMenu, true);
    return () => {
      window.removeEventListener('resize', placeMenu);
      window.removeEventListener('scroll', placeMenu, true);
    };
  }, [open, placeMenu, predictions.length]);

  // Close on outside click.
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      if (wrapRef.current?.contains(target) || listRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const choose = useCallback(
    async (p: Prediction) => {
      setSelectionLock(p.description);
      setValue(p.description);
      onTextChange?.(p.description);
      setOpen(false);
      setPredictions([]);
      setError('');

      // Nominatim result — already have full data, no extra fetch needed
      if (p.placeId.startsWith('nominatim-')) {
        const result = fallbackData.current[p.placeId];
        if (result) onSelect(result);
        return;
      }

      // Google Maps result
      setResolving(true);
      try {
        const result = await resolvePlace(p.placeId, sessionToken.current);
        sessionToken.current = newSessionToken();
        if (result) onSelect(result);
        else setError("Couldn't pinpoint that location. Try another.");
      } catch {
        setError("Couldn't pinpoint that location. Try another.");
      } finally {
        setResolving(false);
      }
    },
    [onSelect, onTextChange]
  );

  const useMyLocation = useCallback(() => {
    if (!navigator.geolocation) return;
    setLocating(true);
    setError('');
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;

          if (!usingFallback) {
            // Try Google reverse geocode first
            const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
            const res = await fetch(
              `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${key}`
            );
            const data = await res.json();
            const top = data.results?.[0];
            if (top) {
              setSelectionLock(top.formatted_address);
              setValue(top.formatted_address);
              onTextChange?.(top.formatted_address);
              const result = await resolvePlace(top.place_id, sessionToken.current);
              sessionToken.current = newSessionToken();
              if (result) { onSelect(result); return; }
            }
          }

          // Fallback: Nominatim reverse geocode
          const revRes = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&addressdetails=1`,
            { headers: { 'User-Agent': 'HomeMine Real Estate App' } }
          );
          const revData = await revRes.json();
          if (revData?.display_name) {
            const addr = revData.address || {};
            const result: LocationResult = {
              formatted: revData.display_name,
              placeId: '',
              street: addr.house_number && addr.road ? `${addr.house_number} ${addr.road}` : addr.road || '',
              city: addr.city || addr.town || addr.village || addr.suburb || '',
              state: addr.state || '',
              zip: addr.postcode || '',
              country: addr.country_code?.toUpperCase() || 'US',
              lat: latitude,
              lng: longitude,
              kind: 'address',
            };
            setSelectionLock(result.formatted);
            setValue(result.formatted);
            onTextChange?.(result.formatted);
            onSelect(result);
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
  }, [onSelect, onTextChange, usingFallback]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open || predictions.length === 0) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((i) => (i + 1) % predictions.length); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => (i - 1 + predictions.length) % predictions.length); }
    else if (e.key === 'Enter' && active >= 0) { e.preventDefault(); choose(predictions[active]); }
    else if (e.key === 'Escape') setOpen(false);
  };

  const isHero = variant === 'hero';
  const fieldCls = isHero
    ? 'w-full h-14 pl-12 pr-12 text-[15px] text-gray-800 placeholder:text-gray-400 bg-white rounded-2xl shadow-2xl border border-gray-100 focus:outline-none focus:ring-4 focus:ring-primary-500/30 focus:border-primary-400 transition'
    : compact
      ? 'w-full h-[40px] pl-10 pr-10 text-[14px] text-gray-800 placeholder:text-gray-400 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition'
      : 'w-full h-12 pl-11 pr-11 text-sm text-gray-800 placeholder:text-gray-400 bg-white rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition';

  return (
    <div ref={wrapRef} className="relative w-full">
      <div className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 ${isHero ? 'w-5 h-5' : 'w-4 h-4'}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => { setSelectionLock(''); setValue(e.target.value); onTextChange?.(e.target.value); }}
        onKeyDown={onKeyDown}
        onFocus={() => predictions.length > 0 && setOpen(true)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        autoComplete="off"
        aria-label="Search by address, city, or ZIP code"
        className={fieldCls}
      />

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

      {open && predictions.length > 0 && menuBox && createPortal(
        <ul
          ref={listRef}
          role="listbox"
          style={{ top: menuBox.top, left: menuBox.left, width: menuBox.width, maxHeight: menuBox.maxHeight }}
          className="fixed z-[80] bg-white border border-gray-100 rounded-2xl shadow-2xl overflow-y-auto"
        >
          {predictions.map((p, i) => (
            <li key={p.placeId} role="option" aria-selected={i === active}>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  choose(p);
                }}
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
            <span>Address, city &amp; ZIP</span>
            <span>{usingFallback ? 'OpenStreetMap' : 'Powered by Google'}</span>
          </li>
        </ul>,
        document.body
      )}

      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default LocationSearch;
