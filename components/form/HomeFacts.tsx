'use client';

import React, { useState, useEffect, useRef } from 'react';
import { usePropertyStore } from '@/lib/store/propertyStore';
import { staticMapUrl, embedMapUrl, googleFreeEmbedUrl, googleStreetViewUrl, streetViewStaticUrl, googleMapsLink, loadGoogleMaps, type LocationResult } from '@/lib/places';
import { detectUserLocation } from '@/lib/geocoding';
import { LocationSearch } from '@/components/ui/LocationSearch';

// Compass heading (degrees) from one coordinate toward another, so the Street
// View camera can be rotated to actually face the building.
function headingBetween(fromLat: number, fromLng: number, toLat: number, toLng: number): number {
  const rad = Math.PI / 180;
  const dLng = (toLng - fromLng) * rad;
  const y = Math.sin(dLng) * Math.cos(toLat * rad);
  const x =
    Math.cos(fromLat * rad) * Math.sin(toLat * rad) -
    Math.sin(fromLat * rad) * Math.cos(toLat * rad) * Math.cos(dLng);
  return (Math.atan2(y, x) / rad + 360) % 360;
}

export const PROPERTY_TYPES = [
  { value: 'single-family', label: 'House' },
  { value: 'apartment', label: 'Apartment' },
  { value: 'condominium', label: 'Condo' },
  { value: 'townhouse', label: 'Townhouse' },
  { value: 'mobile-home', label: 'Mobile home' },
  { value: 'land', label: 'Lot/Land' },
  { value: 'multifamily', label: 'Multi-family' },
];

// Clean monochrome line icons, one per property type (inherit currentColor).
export const PropertyTypeIcon: React.FC<{ type: string; className?: string }> = ({ type, className = 'w-8 h-8' }) => {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
  };
  switch (type) {
    case 'single-family': // House
      return (
        <svg {...common}>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V20h14V9.5" />
          <path d="M10 20v-5h4v5" />
        </svg>
      );
    case 'apartment': // Tall tower
      return (
        <svg {...common}>
          <rect x="6" y="3" width="12" height="18" rx="1" />
          <path d="M9.5 7h1M13.5 7h1M9.5 11h1M13.5 11h1M9.5 15h1M13.5 15h1" />
          <path d="M10.5 21v-3h3v3" />
        </svg>
      );
    case 'condominium': // Mid-rise block
      return (
        <svg {...common}>
          <path d="M4 21V8l4-4h8l4 4v13" />
          <path d="M8 12h2M14 12h2M8 16h2M14 16h2" />
          <path d="M11 21v-3h2v3" />
        </svg>
      );
    case 'townhouse': // Row of connected homes
      return (
        <svg {...common}>
          <path d="M3 21V10l4-3 4 3v11" />
          <path d="M11 21V12l4-3 4 3v9" />
          <path d="M3 21h18" />
          <path d="M6 21v-4h2v4" />
        </svg>
      );
    case 'mobile-home': // Trailer
      return (
        <svg {...common}>
          <path d="M2 9h14l4 3v4H2z" />
          <path d="M5 11h4v3H5z" />
          <circle cx="7" cy="18" r="1.6" />
          <circle cx="16" cy="18" r="1.6" />
        </svg>
      );
    case 'land': // Plot with marker
      return (
        <svg {...common}>
          <path d="M3 17.5 10 13l11 3-7 4.5z" />
          <path d="M16 16V7" />
          <path d="M16 7l4 1.4-4 1.4" />
        </svg>
      );
    case 'multifamily': // Two buildings
      return (
        <svg {...common}>
          <rect x="3" y="9" width="8" height="12" rx="0.5" />
          <rect x="11" y="4" width="10" height="17" rx="0.5" />
          <path d="M5.5 12h3M5.5 16h3" />
          <path d="M14 8h4M14 12h4M14 16h4" />
        </svg>
      );
    default:
      return null;
  }
};

// ---------------------------------------------------------------------------
// Building blocks
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// Map preview — pinned exact location (right column), beycome-style
// ---------------------------------------------------------------------------
// Zoom by selection granularity — near-rooftop for a full address so the
// building itself is clearly visible, neighborhood for a ZIP, wider for a
// city. (A ZIP/city only has a centroid, not a house point.)
const ZOOM_BY_KIND: Record<LocationResult['kind'], number> = {
  address: 20,
  zip: 14,
  city: 12,
  place: 18,
};

export const MapPreview: React.FC<{ location: LocationResult; onUpdate: () => void }> = ({ location, onUpdate }) => {
  const panoRef = useRef<HTMLDivElement>(null);
  const isBuilding = location.kind === 'address' || location.kind === 'place';
  const hasMapsKey = !!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  // 'photo'  → instant static Street View image (default for a building, Google key required)
  // 'live'   → user opened the interactive panorama
  // 'map'    → interactive map (OSM when no key, Google Maps when key present)
  const [view, setView] = useState<'photo' | 'live' | 'map'>(isBuilding && hasMapsKey ? 'photo' : 'map');

  // Reset whenever the address changes.
  useEffect(() => {
    setView(isBuilding && hasMapsKey ? 'photo' : 'map');
  }, [location.lat, location.lng, isBuilding, hasMapsKey]);

  // Boot the interactive panorama only when the user asks for it.
  const openInteractive = () => {
    setView('live');
    loadGoogleMaps()
      .then(() => {
        if (!panoRef.current) return;
        const g = (window as any).google;
        const target = { lat: location.lat, lng: location.lng };
        const svService = new g.maps.StreetViewService();
        svService.getPanorama(
          { location: target, radius: 100, source: g.maps.StreetViewSource.OUTDOOR },
          (data: any, status: string) => {
            if (!panoRef.current) return;
            if (status === 'OK' && data?.location?.latLng) {
              const pano = data.location.latLng;
              const heading = headingBetween(pano.lat(), pano.lng(), target.lat, target.lng);
              new g.maps.StreetViewPanorama(panoRef.current, {
                position: pano,
                pov: { heading, pitch: 8 },
                zoom: 0,
                addressControl: false,
                fullscreenControl: true,
                motionTracking: false,
                motionTrackingControl: false,
                zoomControl: true,
              });
            } else {
              setView('map'); // no panorama after all → map
            }
          }
        );
      })
      .catch(() => setView('map'));
  };

  return (
    <div>
      <div className="group relative rounded-2xl overflow-hidden shadow-xl ring-1 ring-black/5 bg-gray-100 aspect-[16/9] lg:aspect-auto lg:h-[460px]">
        {/* INSTANT first paint — static Street View photo of the building. */}
        {view === 'photo' && (
          <button
            type="button"
            onClick={openInteractive}
            className="absolute inset-0 w-full h-full block"
            aria-label="Explore in Street View"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={streetViewStaticUrl(location.lat, location.lng, { width: 640, height: 480 })}
              alt={`Street View of ${location.formatted}`}
              className="w-full h-full object-cover"
              width={640}
              height={480}
              fetchPriority="high"
              decoding="async"
              onError={() => setView('map')}
            />
            {/* "Explore" hint */}
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-gray-900/75 backdrop-blur-sm text-white text-xs font-semibold rounded-full px-3 py-1.5">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <circle cx="12" cy="9" r="3" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 20c1.5-3 4-4.5 7-4.5s5.5 1.5 7 4.5" />
              </svg>
              Click to look around
            </span>
          </button>
        )}

        {/* Interactive Street View panorama (loaded on click). */}
        <div ref={panoRef} className={`absolute inset-0 w-full h-full ${view === 'live' ? 'block' : 'hidden'}`} />

        {/* Map fallback (no Street View at this address, or a ZIP/city). */}
        {view === 'map' && (
          <iframe
            title={`Map of ${location.formatted}`}
            src={
              hasMapsKey
                ? embedMapUrl(location.lat, location.lng, ZOOM_BY_KIND[location.kind] ?? 18)
                : googleFreeEmbedUrl(location.lat, location.lng, ZOOM_BY_KIND[location.kind] ?? 18)
            }
            className="absolute inset-0 w-full h-full border-0"
            loading="eager"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        )}

        {/* Address chip — click-through so it never blocks interaction. */}
        <div className="pointer-events-none absolute top-3 left-3 flex items-start gap-2 bg-gray-900/80 backdrop-blur-sm text-white rounded-xl px-3 py-2 max-w-[85%] z-10">
          <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-accent-400" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" />
          </svg>
          <div className="min-w-0">
            <p className="text-sm font-medium leading-tight truncate">{location.street || location.city || location.formatted}</p>
            <p className="text-xs text-white/70 truncate">{[location.city, location.state].filter(Boolean).join(', ')}</p>
          </div>
        </div>

        {/* Bottom action pills */}
        <div className="absolute bottom-3 right-3 z-10 flex items-center gap-2">
          <a
            href={googleStreetViewUrl(location.lat, location.lng)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-blue-600/90 text-white text-xs font-semibold rounded-full px-3 py-1.5 shadow hover:bg-blue-700 transition"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="12" cy="9" r="3" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 20c1.5-3 4-4.5 7-4.5s5.5 1.5 7 4.5" />
            </svg>
            Street View
          </a>
          <a
            href={googleMapsLink(location.lat, location.lng)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-white/95 text-gray-800 text-xs font-semibold rounded-full px-3 py-1.5 shadow hover:bg-white transition"
          >
            Google Maps
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
            </svg>
          </a>
        </div>
      </div>
      <div className="text-center mt-3">
        <button onClick={onUpdate} className="text-sm font-semibold text-accent-600 hover:text-accent-700 underline">
          Update location
        </button>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Default map — shown before an address is entered. Centers on the visitor's
// precise browser geolocation (with their permission); if that's declined or
// unavailable, falls back to their actual location resolved from IP via
// detectUserLocation(), so the map always reflects where the visitor really
// is instead of a fixed region. Only if both lookups fail do we fall back to
// a neutral, zoomed-out continental-US view.
// ---------------------------------------------------------------------------
type DefaultCenter = { lat: number; lng: number; zoom: number };

const US_CENTER: DefaultCenter = { lat: 39.8283, lng: -98.5795, zoom: 4 };

export function useDefaultMapCenter(active: boolean): DefaultCenter | null {
  const [center, setCenter] = useState<DefaultCenter | null>(null);

  useEffect(() => {
    if (!active) return;

    let cancelled = false;
    let ipRequested = false;

    const resolveByIp = async () => {
      if (ipRequested) return;
      ipRequested = true;
      const ipLocation = await detectUserLocation();
      if (cancelled) return;
      if (ipLocation?.lat != null && ipLocation?.lon != null) {
        setCenter({ lat: ipLocation.lat, lng: ipLocation.lon, zoom: 11 });
      } else {
        setCenter(US_CENTER);
      }
    };

    if (!('geolocation' in navigator)) {
      resolveByIp();
      return () => {
        cancelled = true;
      };
    }

    const fallback = setTimeout(resolveByIp, 4000);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        clearTimeout(fallback);
        if (cancelled) return;
        setCenter({ lat: pos.coords.latitude, lng: pos.coords.longitude, zoom: 12 });
      },
      () => {
        clearTimeout(fallback);
        resolveByIp();
      },
      { timeout: 4000, maximumAge: 10 * 60 * 1000 }
    );

    return () => {
      cancelled = true;
      clearTimeout(fallback);
    };
  }, [active]);

  return center;
}

export const DefaultMapPreview: React.FC<{ center: DefaultCenter | null }> = ({ center }) => {
  const hasMapsKey = !!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  return (
  <div className="relative rounded-2xl overflow-hidden shadow-xl ring-1 ring-black/5 bg-gray-100 aspect-[16/9] lg:aspect-auto lg:h-[460px]">
    {center ? (
      hasMapsKey ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={staticMapUrl(center.lat, center.lng, { maptype: 'roadmap', zoom: center.zoom, width: 640, height: 480 })}
          alt="Map preview"
          className="w-full h-full object-cover"
          width={640}
          height={480}
          fetchPriority="high"
          decoding="async"
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
        />
      ) : (
        <iframe
          title="Map preview"
          src={googleFreeEmbedUrl(center.lat, center.lng, center.zoom)}
          className="w-full h-full border-0"
          loading="lazy"
        />
      )
    ) : (
      <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-gray-100 to-gray-200" />
    )}
    {/* Darken for legible overlay text */}
    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/75 via-gray-900/15 to-transparent" />
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
      <div className="w-11 h-11 rounded-full bg-white/15 backdrop-blur flex items-center justify-center mb-3 ring-1 ring-white/30">
        <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="11" cy="11" r="7" />
          <path strokeLinecap="round" d="M21 21l-4.3-4.3" />
        </svg>
      </div>
      <p className="text-white font-semibold text-sm sm:text-base drop-shadow">Search your address above</p>
      <p className="text-white/80 text-xs sm:text-sm mt-1 max-w-[220px]">We&apos;ll pin your exact home on the map</p>
    </div>
  </div>
  );
};

// ---------------------------------------------------------------------------
// Main — sticky 2-column layout: form · map (single column on mobile)
// ---------------------------------------------------------------------------
export const HomeFacts: React.FC<{ onContinue?: () => void }> = ({ onContinue }) => {
  const { location, propertyType, setLocation, setFacts } = usePropertyStore();

  const [editingLocation, setEditingLocation] = useState(!location);
  const defaultCenter = useDefaultMapCenter(!location);

  const handleSelect = (result: LocationResult) => {
    setLocation(result);
    setEditingLocation(false);
  };

  const canContinue = !!location && !!propertyType;
  const showSearch = !location || editingLocation;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
      {/* Title — one line */}
      <div className="flex items-baseline gap-3 mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">Home facts</h1>
        <span className="text-sm text-accent-500">*Mandatory fields</span>
      </div>

      {/* Sticky 2-column layout on desktop: address spans the full width on
          its own row, then property type sits left of the sticky map so the
          map's height only has to match that one row (no row-spanning, so
          there's no leftover grid space inflating the address card above
          it). On mobile the map still sits second, right after the address
          card, regardless of column. */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 lg:gap-10">
        {/* Address + For Sale */}
        <div className="order-1 lg:col-span-2 rounded-2xl border border-gray-100 bg-white shadow-sm p-5 sm:p-6">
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

        {/* Map — second on mobile; sticky beside the property type row on desktop */}
        <div className="order-2 lg:col-start-2 lg:row-start-2 lg:self-start lg:sticky lg:top-24">
          {location ? (
            <MapPreview location={location} onUpdate={() => setEditingLocation(true)} />
          ) : (
            <DefaultMapPreview center={defaultCenter} />
          )}
        </div>

        {/* Property type */}
        <div className="order-3 lg:col-start-1 lg:row-start-2 lg:self-start rounded-2xl border border-gray-100 bg-white shadow-sm p-5 sm:p-6">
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

        {/* Continue — only in multi-page mode */}
        {onContinue && (
          <div className="order-4 lg:col-span-2">
            <button
              type="button"
              onClick={onContinue}
              disabled={!canContinue}
              className="w-full sm:w-auto px-8 py-4 bg-accent-500 hover:bg-accent-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-lg hover:shadow-accent-400/40 transition inline-flex items-center justify-center gap-2"
            >
              Continue
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeFacts;
