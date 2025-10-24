'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { searchAddress, detectUserLocation, type AddressResult } from '@/lib/geocoding';

export const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sell' | 'buy' | 'both'>('sell');
  const [searchValue, setSearchValue] = useState('');
  const [addressSuggestions, setAddressSuggestions] = useState<AddressResult[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [userLocation, setUserLocation] = useState<{ lat?: number; lon?: number; country?: string } | null>(null);
  const debounceTimer = useRef<NodeJS.Timeout>();

  // Detect user location on mount
  useEffect(() => {
    const detectLocation = async () => {
      const location = await detectUserLocation();
      if (location) {
        setUserLocation({
          lat: location.lat,
          lon: location.lon,
          country: location.country,
        });
      }
    };
    detectLocation();
  }, []);

  // Auto-detect user location for Buy and Sell & Buy tabs
  useEffect(() => {
    const getLocationByIP = async () => {
      try {
        // Try ip-api.com (more reliable, no rate limits for non-commercial use)
        const response = await fetch('http://ip-api.com/json/?fields=city,regionName,status');
        const data = await response.json();
        
        if (data.status === 'success' && data.city && data.regionName) {
          const locationString = `${data.city}, ${data.regionName}`;
          setSearchValue(locationString);
          return;
        }
        
        // Fallback to ipapi.co
        const response2 = await fetch('https://ipapi.co/json/');
        const data2 = await response2.json();
        if (data2.city && data2.region_code) {
          const locationString = `${data2.city}, ${data2.region_code}`;
          setSearchValue(locationString);
        }
      } catch (error) {
        console.error('Could not fetch location:', error);
        // Silently fail - user can enter location manually
      }
    };

    // Clear search value and close suggestions when switching tabs
    setSearchValue('');
    setShowSuggestions(false);
    setAddressSuggestions([]);

    // Auto-populate location for Buy and Sell & Buy tabs only
    if (activeTab === 'buy' || activeTab === 'both') {
      getLocationByIP();
    }
  }, [activeTab]);

  // Free Geocoding Autocomplete for all tabs with location bias
  useEffect(() => {
    if (searchValue.length > 2) {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }

      debounceTimer.current = setTimeout(async () => {
        try {
          // Pass user location for biased results
          const results = await searchAddress(searchValue, userLocation || undefined);
          setAddressSuggestions(results);
          setShowSuggestions(results.length > 0);
        } catch (error) {
          console.error('Address search error:', error);
          setAddressSuggestions([]);
          setShowSuggestions(false);
        }
      }, 500);

      return () => {
        if (debounceTimer.current) {
          clearTimeout(debounceTimer.current);
        }
      };
    } else {
      setAddressSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchValue, activeTab, userLocation]);

  const handleAddressSelect = (result: AddressResult) => {
    setSearchValue(result.formatted);
    setShowSuggestions(false);
  };

  const tabConfig = {
    sell: {
      buttonLink: '/sell',
      subtitle: (
        <>
          Sell with a top professional for just a 1.5% listing fee.
          <br />
          HomeMine's service is free with no obligation. Get matched in minutes.
        </>
      ),
    },
    buy: {
      buttonLink: '/lead-form',
      subtitle: (
        <>
          Discover your dream home with expert guidance and support.
          <br />
          Free service with no obligation. Start your home buying journey today.
        </>
      ),
    },
    both: {
      buttonLink: '/lead-form',
      subtitle: (
        <>
          Looking to sell and buy? Get matched with top agents who can help you with both.
          <br />
          Seamless transition from your current home to your dream home.
        </>
      ),
    },
  };

  return (
    <section className="relative h-[600px] md:h-[700px] lg:h-[800px] overflow-hidden -mb-1">
      {/* Background Image - USA Real Estate Home */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1920&q=80"
          alt="Beautiful American Family Home"
          fill
          className="object-cover"
          priority
          quality={90}
        />

        {/* Premium Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-transparent" />

        {/* Accent Elements */}
        <div className="absolute top-0 left-0 w-2 h-40 bg-gradient-to-b from-accent-500 via-accent-600 to-transparent" />
        <div className="absolute bottom-0 right-0 w-40 h-2 bg-gradient-to-l from-accent-500 via-accent-600 to-transparent" />

        {/* Glowing Orbs */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-20 left-20 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '1s' }}
        />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center z-10">
        <div className="container-custom">
          <div className="max-w-6xl">
            {/* Main Heading - Responsive */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold mb-4 md:mb-6 leading-tight text-white drop-shadow-2xl text-left">
              {/* Desktop: Single line */}
              <span className="hidden md:inline whitespace-nowrap">
                Find Your Perfect Home with{' '}
                <span className="inline-flex items-baseline gap-0 bg-white/10 backdrop-blur-sm px-2 sm:px-3 py-1 rounded-lg">
                  <span className="text-primary-400">Home</span>
                  <span className="text-accent-500">Mine</span>
                </span>
              </span>
              
              {/* Mobile: Wrapped for readability */}
              <span className="md:hidden">
                <span className="block">Find Your Perfect</span>
                <span className="block">Home with{' '}
                  <span className="inline-flex items-baseline gap-0 bg-white/10 backdrop-blur-sm px-2 py-1 rounded-lg">
                    <span className="text-primary-400">Home</span>
                    <span className="text-accent-500">Mine</span>
                  </span>
                </span>
              </span>
            </h1>

            {/* Subtitle - Mobile responsive */}
            <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-6 md:mb-8 text-gray-200 font-light max-w-3xl drop-shadow-lg leading-relaxed transition-all duration-300 text-left">
              {tabConfig[activeTab].subtitle}
            </p>

            {/* Search Bar with Tabs - Mobile responsive */}
            <div className="max-w-4xl mb-12 md:mb-20">
              {/* Tabs Container - Mobile responsive */}
              <div className="inline-flex gap-1 mb-0 bg-white/10 backdrop-blur-md p-1 sm:p-1.5 rounded-t-2xl w-full sm:w-auto">
                <button
                  onClick={() => setActiveTab('sell')}
                  className={`flex-1 sm:flex-none px-3 sm:px-6 py-2 sm:py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-300 ${activeTab === 'sell'
                    ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg scale-105'
                    : 'bg-transparent text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                >
                  Sell
                </button>
                <button
                  onClick={() => setActiveTab('buy')}
                  className={`flex-1 sm:flex-none px-3 sm:px-6 py-2 sm:py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-300 ${activeTab === 'buy'
                    ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg scale-105'
                    : 'bg-transparent text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                >
                  Buy
                </button>
                <button
                  onClick={() => setActiveTab('both')}
                  className={`flex-1 sm:flex-none px-3 sm:px-6 py-2 sm:py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-300 whitespace-nowrap ${activeTab === 'both'
                    ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg scale-105'
                    : 'bg-transparent text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                >
                  Sell & Buy
                </button>
              </div>

              {/* Search Input Container - Mobile responsive */}
              <div className="relative">
                <div className="bg-white rounded-b-3xl rounded-tr-3xl shadow-2xl overflow-hidden">
                  <div className="flex flex-col lg:flex-row items-stretch">
                    {/* Input Field */}
                    <div className="flex-1 p-1 sm:p-1.5">
                      <input
                        type="text"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        placeholder={
                          activeTab === 'sell'
                            ? 'Enter the address you are selling'
                            : activeTab === 'buy'
                            ? 'City, State or ZIP'
                            : 'Enter the address you are selling'
                        }
                        className="w-full h-full px-3 sm:px-6 py-2 sm:py-3 text-gray-800 text-sm sm:text-base placeholder:text-gray-400 focus:outline-none bg-transparent"
                      />
                    </div>

                    {/* Divider - Hidden on mobile */}
                    <div className="hidden lg:block w-px bg-gray-200 my-2"></div>

                    {/* Button */}
                    <div className="p-1 sm:p-1.5">
                      <Link href={`${tabConfig[activeTab].buttonLink}?address=${encodeURIComponent(searchValue)}&type=${activeTab}`}>
                        <button className="group relative w-full h-full px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-xl font-bold text-sm sm:text-base shadow-lg hover:shadow-orange-500/50 transform hover:scale-105 transition-all duration-300">
                          <span className="flex items-center justify-center gap-2">
                            <span>Find Your Match</span>
                            <svg
                              className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2.5}
                                d="M13 7l5 5m0 0l-5 5m5-5H6"
                              />
                            </svg>
                          </span>
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Address Suggestions Dropdown - For all tabs */}
                {showSuggestions && addressSuggestions.length > 0 && (
                  <div className="absolute z-50 w-full mt-2 bg-white border border-gray-300 rounded-2xl shadow-2xl max-h-80 overflow-y-auto">
                    {addressSuggestions.map((result, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleAddressSelect(result)}
                        className="w-full text-left px-6 py-4 hover:bg-neutral-50 transition-colors border-b border-gray-100 last:border-b-0 first:rounded-t-2xl last:rounded-b-2xl"
                      >
                        <div className="flex items-start gap-3">
                          <svg className="w-4 h-4 text-neutral-400 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="text-sm text-gray-900">{result.formatted}</span>
                        </div>
                      </button>
                    ))}
                    <div className="px-4 py-2 bg-neutral-50 border-t border-neutral-200 flex items-center justify-end gap-2">
                      <span className="text-xs text-neutral-500">powered by</span>
                      <svg className="h-3" viewBox="0 0 80 20" fill="none">
                        <text x="0" y="15" fontSize="14" fill="#4285F4" fontWeight="bold">Google</text>
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Stats with Premium Glass Design - Mobile responsive */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-6 max-w-3xl">
              <div className="group text-center p-2 sm:p-4 md:p-6 bg-white/5 backdrop-blur-md rounded-lg sm:rounded-xl border border-white/10 hover:bg-white/10 hover:border-accent-500/50 transition-all duration-300 hover:scale-105">
                <div className="text-2xl sm:text-3xl md:text-5xl font-bold text-accent-500 mb-1 sm:mb-2 group-hover:scale-110 transition-transform">
                  500+
                </div>
                <div className="text-[10px] sm:text-xs md:text-sm text-gray-300 font-medium">Happy Clients</div>
              </div>
              <div className="group text-center p-2 sm:p-4 md:p-6 bg-white/5 backdrop-blur-md rounded-lg sm:rounded-xl border border-white/10 hover:bg-white/10 hover:border-accent-500/50 transition-all duration-300 hover:scale-105">
                <div className="text-2xl sm:text-3xl md:text-5xl font-bold text-accent-500 mb-1 sm:mb-2 group-hover:scale-110 transition-transform">
                  1000+
                </div>
                <div className="text-[10px] sm:text-xs md:text-sm text-gray-300 font-medium">Properties Sold</div>
              </div>
              <div className="group text-center p-2 sm:p-4 md:p-6 bg-white/5 backdrop-blur-md rounded-lg sm:rounded-xl border border-white/10 hover:bg-white/10 hover:border-accent-500/50 transition-all duration-300 hover:scale-105">
                <div className="text-2xl sm:text-3xl md:text-5xl font-bold text-accent-500 mb-1 sm:mb-2 group-hover:scale-110 transition-transform">
                  15+
                </div>
                <div className="text-[10px] sm:text-xs md:text-sm text-gray-300 font-medium">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-white/70 animate-bounce z-10">
        <span className="text-xs font-medium uppercase tracking-wider">Scroll Down</span>
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
};
