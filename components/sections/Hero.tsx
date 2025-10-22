'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sell' | 'buy' | 'both'>('sell');
  const [searchValue, setSearchValue] = useState('');
  const [addressSuggestions, setAddressSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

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

    // Auto-populate location for Buy and Sell & Buy tabs
    if (activeTab === 'buy' || activeTab === 'both') {
      getLocationByIP();
    } else {
      // Clear the search value when switching to Sell tab
      setSearchValue('');
    }
  }, [activeTab]);

  // Google Places Autocomplete for Sell tab - Supports ZIP codes and addresses
  useEffect(() => {
    if (
      activeTab === 'sell' && 
      typeof window !== 'undefined' && 
      (window as any).google &&
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY &&
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY !== 'your_google_maps_api_key_here'
    ) {
      try {
        const autocompleteService = new (window as any).google.maps.places.AutocompleteService();

        // Check if input is a ZIP code (5 digits for US, or other postal code patterns)
        const isZipCode = /^\d{5}(-\d{4})?$/.test(searchValue.trim());
        
        if (searchValue.length > 2) {
          // Different search strategy for ZIP codes vs addresses
          // No country restriction = works worldwide
          const searchOptions: any = {
            input: searchValue,
            // Removed country restriction to support worldwide searches
          };

          // If it looks like a ZIP code, search for postal codes and addresses
          if (isZipCode || /^\d+$/.test(searchValue)) {
            searchOptions.types = ['postal_code', 'geocode', 'address'];
          } else {
            // For text input, search addresses
            searchOptions.types = ['address', 'geocode'];
          }

          autocompleteService.getPlacePredictions(
            searchOptions,
            (predictions: any, status: any) => {
              if (status === (window as any).google.maps.places.PlacesServiceStatus.OK && predictions) {
                setAddressSuggestions(predictions);
                setShowSuggestions(true);
              } else {
                setAddressSuggestions([]);
                setShowSuggestions(false);
              }
            }
          );
        } else {
          setAddressSuggestions([]);
          setShowSuggestions(false);
        }
      } catch (error) {
        console.error('Google Maps autocomplete error:', error);
        setAddressSuggestions([]);
        setShowSuggestions(false);
      }
    } else {
      setAddressSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchValue, activeTab]);

  const handleAddressSelect = (address: string) => {
    setSearchValue(address);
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
            {/* Main Heading - Single line, better contrast */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold mb-6 leading-tight text-white drop-shadow-2xl text-left whitespace-nowrap -ml-4">
              Find Your Perfect Home with{' '}
              <span className="inline-flex items-baseline gap-2 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-lg">
                <span className="text-primary-400">Home</span>
                <span className="text-accent-500">Mine</span>
              </span>
            </h1>

            {/* Subtitle - Consistent left alignment */}
            <p className="text-lg md:text-xl lg:text-2xl mb-8 text-gray-200 font-light max-w-3xl drop-shadow-lg leading-relaxed transition-all duration-300 text-left -ml-4">
              {tabConfig[activeTab].subtitle}
            </p>

            {/* Search Bar with Tabs - Consistent left alignment */}
            <div className="max-w-4xl mb-20 -ml-4">
              {/* Tabs Container - Smaller size */}
              <div className="inline-flex gap-1 mb-0 bg-white/10 backdrop-blur-md p-1.5 rounded-t-2xl">
                <button
                  onClick={() => setActiveTab('sell')}
                  className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${activeTab === 'sell'
                    ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg scale-105'
                    : 'bg-transparent text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                >
                  Sell
                </button>
                <button
                  onClick={() => setActiveTab('buy')}
                  className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${activeTab === 'buy'
                    ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg scale-105'
                    : 'bg-transparent text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                >
                  Buy
                </button>
                <button
                  onClick={() => setActiveTab('both')}
                  className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 whitespace-nowrap ${activeTab === 'both'
                    ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg scale-105'
                    : 'bg-transparent text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                >
                  Sell & Buy
                </button>
              </div>

              {/* Search Input Container - Sleek Modern Design */}
              <div className="relative">
                <div className="bg-white rounded-b-3xl rounded-tr-3xl shadow-2xl overflow-hidden">
                  <div className="flex flex-col lg:flex-row items-stretch">
                    {/* Input Field */}
                    <div className="flex-1 p-1.5">
                      <input
                        type="text"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        placeholder={
                          activeTab === 'sell'
                            ? 'Enter the address you are selling'
                            : activeTab === 'buy'
                            ? 'Enter location to search homes'
                            : 'Enter your location'
                        }
                        className="w-full h-full px-6 py-3 text-gray-800 text-base placeholder:text-gray-400 focus:outline-none bg-transparent"
                      />
                    </div>

                    {/* Divider - Hidden on mobile */}
                    <div className="hidden lg:block w-px bg-gray-200 my-2"></div>

                    {/* Button */}
                    <div className="p-1.5">
                      <Link href={`${tabConfig[activeTab].buttonLink}?address=${encodeURIComponent(searchValue)}&type=${activeTab}`}>
                        <button className="group relative w-full h-full px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-xl font-bold text-base shadow-lg hover:shadow-orange-500/50 transform hover:scale-105 transition-all duration-300 whitespace-nowrap">
                          <span className="flex items-center justify-center gap-2">
                            <span>Find Your Match</span>
                            <svg
                              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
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

                {/* Address Suggestions Dropdown - Only for Sell tab */}
                {activeTab === 'sell' && showSuggestions && addressSuggestions.length > 0 && (
                  <div className="absolute z-50 w-full mt-2 bg-white border-2 border-gray-200 rounded-2xl shadow-2xl max-h-80 overflow-y-auto">
                    {addressSuggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleAddressSelect(suggestion.description)}
                        className="w-full text-left px-6 py-4 hover:bg-primary-50 transition-colors border-b border-gray-100 last:border-b-0 first:rounded-t-2xl last:rounded-b-2xl"
                      >
                        <div className="flex items-start gap-3">
                          <svg className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="text-base text-gray-700">{suggestion.description}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Stats with Premium Glass Design - Consistent alignment */}
            <div className="grid grid-cols-3 gap-4 md:gap-6 max-w-3xl -ml-4">
              <div className="group text-center p-4 md:p-6 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:bg-white/10 hover:border-accent-500/50 transition-all duration-300 hover:scale-105">
                <div className="text-3xl md:text-5xl font-bold text-accent-500 mb-2 group-hover:scale-110 transition-transform">
                  500+
                </div>
                <div className="text-xs md:text-sm text-gray-300 font-medium">Happy Clients</div>
              </div>
              <div className="group text-center p-4 md:p-6 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:bg-white/10 hover:border-accent-500/50 transition-all duration-300 hover:scale-105">
                <div className="text-3xl md:text-5xl font-bold text-accent-500 mb-2 group-hover:scale-110 transition-transform">
                  1000+
                </div>
                <div className="text-xs md:text-sm text-gray-300 font-medium">Properties Sold</div>
              </div>
              <div className="group text-center p-4 md:p-6 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:bg-white/10 hover:border-accent-500/50 transition-all duration-300 hover:scale-105">
                <div className="text-3xl md:text-5xl font-bold text-accent-500 mb-2 group-hover:scale-110 transition-transform">
                  15+
                </div>
                <div className="text-xs md:text-sm text-gray-300 font-medium">Years Experience</div>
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
