/**
 * Free Geocoding Service
 * Uses Geoapify (free tier) with OpenStreetMap Nominatim as fallback
 */

export interface AddressResult {
  formatted: string;
  street?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  latitude?: number;
  longitude?: number;
}

/**
 * Search for addresses using free geocoding APIs with location bias
 * @param query - Address or ZIP code to search
 * @param userLocation - Optional user location for biasing results {lat, lon, country}
 * @returns Array of matching addresses
 */
export async function searchAddress(
  query: string,
  userLocation?: { lat?: number; lon?: number; country?: string }
): Promise<AddressResult[]> {
  if (!query || query.length < 3) {
    return [];
  }

  // Try Geoapify first (free tier: 3000 requests/day) if API key is available
  const geoapifyKey = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY;
  
  if (geoapifyKey && geoapifyKey !== 'your_geoapify_api_key_here') {
    try {
      const results = await searchWithGeoapify(query, geoapifyKey, userLocation);
      if (results.length > 0) return results;
    } catch (error) {
      // Silently fall through to Nominatim
      console.log('Geoapify unavailable, using OpenStreetMap');
    }
  }

  // Use OpenStreetMap Nominatim (free, no API key needed)
  try {
    return await searchWithNominatim(query, userLocation);
  } catch (error) {
    console.error('Geocoding error:', error);
    return [];
  }
}

/**
 * Geoapify Geocoding API
 * Supports worldwide address search with location bias
 */
async function searchWithGeoapify(
  query: string,
  apiKey: string,
  userLocation?: { lat?: number; lon?: number; country?: string }
): Promise<AddressResult[]> {
  // Build URL with location bias if available
  let url = `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(
    query
  )}&apiKey=${apiKey}&limit=8&type=street,postcode,city`;

  // Add location bias for better results
  if (userLocation?.lat && userLocation?.lon) {
    url += `&bias=proximity:${userLocation.lon},${userLocation.lat}`;
  }
  
  // Filter by country if known
  if (userLocation?.country) {
    url += `&filter=countrycode:${userLocation.country.toLowerCase()}`;
  }

  const response = await fetch(url);
  if (!response.ok) throw new Error('Geoapify request failed');

  const data = await response.json();

  return (data.features || []).map((feature: any) => {
    const props = feature.properties;
    
    // Build formatted address with more detail
    let formatted = props.formatted || '';
    if (!formatted && props.address_line1) {
      const parts = [
        props.address_line1,
        props.address_line2,
        props.city,
        props.state,
        props.postcode,
        props.country
      ].filter(Boolean);
      formatted = parts.join(', ');
    }

    return {
      formatted,
      street: props.street || props.housenumber ? `${props.housenumber || ''} ${props.street || ''}`.trim() : props.address_line1,
      city: props.city || props.town || props.village,
      state: props.state || props.state_code,
      zipCode: props.postcode,
      country: props.country,
      latitude: feature.geometry?.coordinates?.[1],
      longitude: feature.geometry?.coordinates?.[0],
    };
  });
}

/**
 * OpenStreetMap Nominatim API (Free, no API key required)
 * Rate limit: 1 request per second
 * Supports worldwide address search with location bias
 */
async function searchWithNominatim(
  query: string,
  userLocation?: { lat?: number; lon?: number; country?: string }
): Promise<AddressResult[]> {
  // Build URL with location bias
  let url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
    query
  )}&format=json&addressdetails=1&limit=8`;

  // Add viewbox for location bias (prioritize nearby results)
  if (userLocation?.lat && userLocation?.lon) {
    const lat = userLocation.lat;
    const lon = userLocation.lon;
    // Create a bounding box around user location (roughly 100km radius)
    const delta = 1; // approximately 111km per degree
    url += `&viewbox=${lon - delta},${lat + delta},${lon + delta},${lat - delta}&bounded=0`;
  }

  // Filter by country if known
  if (userLocation?.country) {
    url += `&countrycodes=${userLocation.country.toLowerCase()}`;
  }

  const response = await fetch(url, {
    headers: {
      'User-Agent': 'HomeMine Real Estate App', // Required by Nominatim
    },
  });

  if (!response.ok) throw new Error('Nominatim request failed');

  const data = await response.json();

  return data.map((item: any) => {
    const addr = item.address || {};
    
    // Build a cleaner formatted address
    const parts = [
      addr.house_number && addr.road ? `${addr.house_number} ${addr.road}` : addr.road,
      addr.city || addr.town || addr.village || addr.suburb,
      addr.state || addr.state_district,
      addr.postcode,
      addr.country
    ].filter(Boolean);

    return {
      formatted: parts.join(', '),
      street: addr.house_number && addr.road ? `${addr.house_number} ${addr.road}` : addr.road,
      city: addr.city || addr.town || addr.village || addr.suburb,
      state: addr.state || addr.state_district,
      zipCode: addr.postcode,
      country: addr.country,
      latitude: parseFloat(item.lat),
      longitude: parseFloat(item.lon),
    };
  });
}

/**
 * Validate and parse a ZIP code
 */
export function isValidZipCode(zip: string): boolean {
  return /^\d{5}(-\d{4})?$/.test(zip.trim());
}

/**
 * Get location details from ZIP code
 */
export async function getLocationFromZip(zipCode: string): Promise<AddressResult | null> {
  if (!isValidZipCode(zipCode)) return null;

  const results = await searchAddress(zipCode);
  return results[0] || null;
}

/**
 * Detect user's location from IP
 */
export async function detectUserLocation(): Promise<{
  lat?: number;
  lon?: number;
  country?: string;
  city?: string;
  region?: string;
} | null> {
  try {
    // Try ip-api.com first
    const response = await fetch('http://ip-api.com/json/?fields=lat,lon,countryCode,city,regionName,status');
    const data = await response.json();
    
    if (data.status === 'success') {
      return {
        lat: data.lat,
        lon: data.lon,
        country: data.countryCode,
        city: data.city,
        region: data.regionName,
      };
    }
    
    // Fallback to ipapi.co
    const response2 = await fetch('https://ipapi.co/json/');
    const data2 = await response2.json();
    
    return {
      lat: data2.latitude,
      lon: data2.longitude,
      country: data2.country_code,
      city: data2.city,
      region: data2.region,
    };
  } catch (error) {
    console.error('Could not detect location:', error);
    return null;
  }
}
