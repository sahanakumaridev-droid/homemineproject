/**
 * Google Places + geocoding helpers.
 *
 * Powers the location search across the site. The key job here is turning a
 * user's selection (a city, ZIP code, or full street address) into a precise,
 * geocoded result — exact latitude/longitude plus structured address parts —
 * the same way beycome resolves a typed address to a pinned map location.
 */

export interface LocationResult {
  /** Full human-readable address, e.g. "1870 Tearcoat Rd, Alcolu, SC 29001, USA" */
  formatted: string;
  placeId: string;
  /** Street number + route, e.g. "1870 Tearcoat Rd" */
  street: string;
  city: string;
  /** Two-letter state code, e.g. "SC" */
  state: string;
  zip: string;
  country: string;
  /** Exact coordinates resolved from Place Details */
  lat: number;
  lng: number;
  /** Granularity of the selection, useful for UX copy */
  kind: 'address' | 'city' | 'zip' | 'place';
}

export interface Prediction {
  description: string;
  placeId: string;
  primary: string;
  secondary: string;
  /** Place types reported by Google, e.g. ["street_address"], ["postal_code"], ["locality"] */
  types: string[];
  /** Ranges in `description` that match the query (for bold highlighting). */
  matches: { offset: number; length: number }[];
}

const MAPS_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

let mapsPromise: Promise<void> | null = null;
let autocompleteService: any = null;
let placesService: any = null;

/** Load the Google Maps JS API (with the Places library) exactly once. */
export function loadGoogleMaps(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.google?.maps?.places) return Promise.resolve();
  if (mapsPromise) return mapsPromise;

  mapsPromise = new Promise<void>((resolve, reject) => {
    if (!MAPS_KEY) {
      reject(new Error('NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is not set'));
      return;
    }

    const existing = document.getElementById('google-maps-script') as HTMLScriptElement | null;
    if (existing) {
      // Hero (or another mount) already injected the script — wait for it.
      if (window.google?.maps?.places) return resolve();
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', () => reject(new Error('Google Maps failed to load')));
      return;
    }

    const callbackName = '__hmInitGoogleMaps';
    (window as any)[callbackName] = () => resolve();

    const script = document.createElement('script');
    script.id = 'google-maps-script';
    script.src = `https://maps.googleapis.com/maps/api/js?key=${MAPS_KEY}&libraries=places&callback=${callbackName}`;
    script.async = true;
    script.defer = true;
    script.onerror = () => reject(new Error('Google Maps failed to load'));
    document.head.appendChild(script);
  });

  return mapsPromise;
}

export function newSessionToken(): any {
  return window.google?.maps?.places ? new window.google.maps.places.AutocompleteSessionToken() : null;
}

/**
 * Fetch autocomplete predictions for a query. Accepts cities, ZIP codes, and
 * street addresses (Google's `geocode` type covers all three).
 */
export async function getPredictions(input: string, sessionToken?: any): Promise<Prediction[]> {
  await loadGoogleMaps();
  if (!autocompleteService) {
    autocompleteService = new window.google.maps.places.AutocompleteService();
  }

  return new Promise((resolve) => {
    autocompleteService.getPlacePredictions(
      {
        input,
        sessionToken,
        componentRestrictions: { country: 'us' },
        types: ['geocode'],
      },
      (predictions: any[] | null, status: string) => {
        if (status !== 'OK' || !predictions) {
          resolve([]);
          return;
        }
        resolve(
          predictions.map((p) => ({
            description: p.description,
            placeId: p.place_id,
            primary: p.structured_formatting?.main_text ?? p.description,
            secondary: p.structured_formatting?.secondary_text ?? '',
            types: p.types ?? [],
            matches: p.matched_substrings ?? [],
          }))
        );
      }
    );
  });
}

/**
 * Resolve a place_id to exact coordinates and structured address parts using
 * Place Details. Reuses the autocomplete session token so the lookup is billed
 * as part of the same session.
 */
export async function resolvePlace(placeId: string, sessionToken?: any): Promise<LocationResult | null> {
  await loadGoogleMaps();
  if (!placesService) {
    // PlacesService needs an attribution container; a detached div is fine.
    placesService = new window.google.maps.places.PlacesService(document.createElement('div'));
  }

  return new Promise((resolve) => {
    placesService.getDetails(
      {
        placeId,
        sessionToken,
        fields: ['geometry', 'address_components', 'formatted_address', 'place_id', 'types'],
      },
      (place: any | null, status: string) => {
        if (status !== 'OK' || !place?.geometry?.location) {
          resolve(null);
          return;
        }
        const loc = place.geometry.location;
        resolve({
          ...parseComponents(place.address_components ?? []),
          formatted: place.formatted_address ?? '',
          placeId: place.place_id ?? placeId,
          lat: typeof loc.lat === 'function' ? loc.lat() : loc.lat,
          lng: typeof loc.lng === 'function' ? loc.lng() : loc.lng,
          kind: classifyTypes(place.types ?? []),
        });
      }
    );
  });
}

function classifyTypes(types: string[]): LocationResult['kind'] {
  if (types.includes('street_address') || types.includes('premise') || types.includes('subpremise')) return 'address';
  if (types.includes('postal_code')) return 'zip';
  if (types.includes('locality') || types.includes('postal_town') || types.includes('administrative_area_level_3')) return 'city';
  return 'place';
}

function parseComponents(components: any[]): Pick<LocationResult, 'street' | 'city' | 'state' | 'zip' | 'country'> {
  const get = (type: string, short = false) => {
    const c = components.find((comp) => comp.types?.includes(type));
    return c ? (short ? c.short_name : c.long_name) : '';
  };

  const streetNumber = get('street_number');
  const route = get('route');
  const street = [streetNumber, route].filter(Boolean).join(' ');

  return {
    street,
    city: get('locality') || get('postal_town') || get('sublocality') || get('administrative_area_level_3'),
    state: get('administrative_area_level_1', true),
    zip: get('postal_code'),
    country: get('country', true) || 'US',
  };
}

/**
 * Build a Google Static Maps satellite image URL for a pinned location.
 * Renders as a plain <img> src — no extra script or CORS concerns.
 */
export function staticMapUrl(
  lat: number,
  lng: number,
  opts: { zoom?: number; width?: number; height?: number; scale?: number; maptype?: 'roadmap' | 'satellite' | 'hybrid' } = {}
): string {
  const { zoom = 16, width = 600, height = 360, scale = 2, maptype = 'hybrid' } = opts;
  const params = new URLSearchParams({
    center: `${lat},${lng}`,
    zoom: String(zoom),
    size: `${width}x${height}`,
    scale: String(scale),
    maptype,
    key: MAPS_KEY ?? '',
  });
  params.append('markers', `color:0xf97316|${lat},${lng}`);
  return `https://maps.googleapis.com/maps/api/staticmap?${params.toString()}`;
}

/**
 * Static Street View image of the building — a single, cacheable <img> that
 * paints instantly (far faster than booting the interactive panorama).
 *
 * `heading` is intentionally omitted: the Street View Static API then auto-aims
 * the camera at the requested location from the nearest photo — i.e. straight
 * at the building. `return_error_code=true` makes it 404 (instead of returning
 * a gray "no imagery" tile) when there's no Street View, so the <img> onError
 * can fall back to the map.
 */
export function streetViewStaticUrl(
  lat: number,
  lng: number,
  opts: { width?: number; height?: number; fov?: number; pitch?: number; scale?: number } = {}
): string {
  const { width = 640, height = 480, fov = 80, pitch = 6, scale = 2 } = opts;
  const params = new URLSearchParams({
    size: `${width}x${height}`,
    location: `${lat},${lng}`,
    fov: String(fov),
    pitch: String(pitch),
    scale: String(scale),
    return_error_code: 'true',
    source: 'outdoor',
    key: MAPS_KEY ?? '',
  });
  return `https://maps.googleapis.com/maps/api/streetview?${params.toString()}`;
}

/**
 * Interactive Google Maps Embed URL (pan/zoom/Street View) centered on the
 * exact coordinates with a marker. Requires the "Maps Embed API" enabled.
 *
 * Defaults to the standard roadmap ("building") view — it shows building
 * footprints and streets, and loads far faster than heavy satellite imagery.
 */
export function embedMapUrl(
  lat: number,
  lng: number,
  zoom = 16,
  maptype: 'roadmap' | 'satellite' = 'roadmap'
): string {
  const params = new URLSearchParams({
    key: MAPS_KEY ?? '',
    q: `${lat},${lng}`,
    zoom: String(zoom),
    maptype,
  });
  return `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
}

/** Deep link to the location on Google Maps. */
export function googleMapsLink(lat: number, lng: number): string {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}

/** Free OpenStreetMap embed — works with no API key. */
export function osmEmbedUrl(lat: number, lng: number, zoom = 16): string {
  const delta = zoom >= 18 ? 0.001 : zoom >= 15 ? 0.005 : 0.02;
  return (
    `https://www.openstreetmap.org/export/embed.html` +
    `?bbox=${lng - delta},${lat - delta},${lng + delta},${lat + delta}` +
    `&layer=mapnik&marker=${lat},${lng}`
  );
}

/**
 * Free Google Maps hybrid satellite embed — no API key required.
 * t=h → hybrid (aerial satellite + road labels). At zoom 20 the building
 * rooftop and footprint are clearly visible, matching Zillow/Redfin style.
 */
export function googleFreeEmbedUrl(lat: number, lng: number, zoom = 20): string {
  return `https://maps.google.com/maps?q=${lat},${lng}&t=h&z=${zoom}&output=embed`;
}

/** Opens Google Street View for the address in a new tab (no API key needed). */
export function googleStreetViewUrl(lat: number, lng: number): string {
  return `https://maps.google.com/maps?q=&layer=c&cbll=${lat},${lng}&cbp=12,0,,0,0`;
}
