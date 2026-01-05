'use client';

import React, { useState, useEffect, useRef } from 'react';

interface AddressResult {
  formatted: string;
  place_id?: string;
  street_number?: string;
  route?: string;
  locality?: string;
  administrative_area_level_1?: string;
  postal_code?: string;
  country?: string;
}

interface AddressAutocompleteUSProps {
  value: string;
  onChange: (value: string) => void;
  onSelect: (address: AddressResult) => void;
  placeholder?: string;
  className?: string;
  autoFocus?: boolean;
}

export const AddressAutocompleteUS: React.FC<AddressAutocompleteUSProps> = ({
  value,
  onChange,
  onSelect,
  placeholder = "123 Main Street, City, State 12345",
  className = "",
  autoFocus = false
}) => {
  const [suggestions, setSuggestions] = useState<AddressResult[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const debounceTimer = useRef<NodeJS.Timeout>();
  const inputRef = useRef<HTMLInputElement>(null);

  // Google Places Autocomplete
  useEffect(() => {
    if (value.length < 3) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    setIsLoading(true);
    debounceTimer.current = setTimeout(() => {
      searchAddresses(value);
    }, 300);

    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [value]);

  const searchAddresses = async (query: string) => {
    try {
      // Try Google Places API first (most accurate for US addresses)
      if (typeof window !== 'undefined' && window.google?.maps?.places) {
        const service = new window.google.maps.places.AutocompleteService();
        
        service.getPlacePredictions({
          input: query,
          types: ['address'],
          componentRestrictions: { country: 'us' }
        }, (predictions, status) => {
          setIsLoading(false);
          
          if (status === window.google.maps.places.PlacesServiceStatus.OK && predictions) {
            const results: AddressResult[] = predictions.map((prediction) => ({
              formatted: prediction.description,
              place_id: prediction.place_id
            }));
            
            setSuggestions(results);
            setShowSuggestions(results.length > 0);
          } else {
            // Fallback to free service
            fallbackToFreeService(query);
          }
        });
      } else {
        // Google Maps not loaded, use fallback
        fallbackToFreeService(query);
      }
    } catch (error) {
      console.error('Address search error:', error);
      fallbackToFreeService(query);
    }
  };

  const fallbackToFreeService = async (query: string) => {
    try {
      // Use OpenStreetMap Nominatim as fallback
      const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&addressdetails=1&limit=5&countrycodes=us`;
      
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'HomeMine Real Estate App'
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        const results: AddressResult[] = data.map((item: any) => {
          const addr = item.address || {};
          return {
            formatted: item.display_name,
            street_number: addr.house_number,
            route: addr.road,
            locality: addr.city || addr.town || addr.village,
            administrative_area_level_1: addr.state,
            postal_code: addr.postcode,
            country: 'United States'
          };
        });
        
        setSuggestions(results);
        setShowSuggestions(results.length > 0);
      }
    } catch (error) {
      console.error('Fallback geocoding failed:', error);
      setSuggestions([]);
      setShowSuggestions(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelect = (address: AddressResult) => {
    onChange(address.formatted);
    onSelect(address);
    setShowSuggestions(false);
    setSuggestions([]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (inputRef.current && !inputRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={inputRef}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => {
          if (suggestions.length > 0) {
            setShowSuggestions(true);
          }
        }}
        placeholder={placeholder}
        className={`w-full ${className}`}
        autoFocus={autoFocus}
        autoComplete="off"
      />
      
      {isLoading && (
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-600"></div>
        </div>
      )}

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute z-50 w-full mt-2 bg-white border-2 border-gray-200 rounded-xl shadow-2xl max-h-80 overflow-y-auto">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSelect(suggestion)}
              className="w-full px-6 py-4 text-left hover:bg-primary-50 hover:border-l-4 hover:border-l-primary-500 transition-all duration-200 border-b border-gray-100 last:border-b-0"
            >
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-gray-900 font-medium truncate">
                    {suggestion.formatted}
                  </div>
                </div>
              </div>
            </button>
          ))}
          
          <div className="px-4 py-2 text-xs text-gray-500 bg-gray-50 border-t">
            <div className="flex items-center justify-between">
              <span>Powered by Google Places</span>
              <span>US addresses only</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};