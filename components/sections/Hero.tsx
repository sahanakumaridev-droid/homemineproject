'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sell'>('sell');
  const [searchValue, setSearchValue] = useState('');
  const [addressSuggestions, setAddressSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [detectingLocation, setDetectingLocation] = useState(false);

  const detectCurrentLocation = () => {
    if (!navigator.geolocation) return;
    setDetectingLocation(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(
            `https://photon.komoot.io/reverse?lat=${latitude}&lon=${longitude}&lang=en`
          );
          const data = await res.json();
          const p = data.features?.[0]?.properties;
          if (p) {
            const label = [p.name, p.city, p.state].filter(Boolean).join(', ');
            setSearchValue(label || `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
          }
        } catch {} finally {
          setDetectingLocation(false);
        }
      },
      () => setDetectingLocation(false),
      { enableHighAccuracy: false, timeout: 10000 }
    );
  };

  // Seller-only: user enters address manually, clear search on mount
  useEffect(() => {
    setSearchValue('');
  }, []);

  // Free address autocomplete using Photon API (OpenStreetMap)
  useEffect(() => {
    if (searchValue.length <= 2) {
      setAddressSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    let cancelled = false;

    const fetchSuggestions = async () => {
      try {
        // Bias autocomplete results toward California (lat/lon = CA centroid)
        const response = await fetch(
          `https://photon.komoot.io/api/?q=${encodeURIComponent(searchValue)}&limit=5&lang=en&lat=36.7783&lon=-119.4179`
        );
        const data = await response.json();
        if (cancelled) return;
        const features = data?.features || [];
        if (features.length > 0) {
          setAddressSuggestions(features);
          setShowSuggestions(true);
        } else {
          setAddressSuggestions([]);
          setShowSuggestions(false);
        }
      } catch {
        if (!cancelled) {
          setAddressSuggestions([]);
          setShowSuggestions(false);
        }
      }
    };

    const timer = setTimeout(fetchSuggestions, 300);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [searchValue]);

  const handleAddressSelect = (displayName: string) => {
    setSearchValue(displayName);
    setShowSuggestions(false);
  };

  const formatPhotonLabel = (suggestion: any) => {
    const p = suggestion.properties || {};
    const name = p.name || '';
    const street = p.street || '';
    const housenumber = p.housenumber || '';
    const city = p.city || '';
    const state = p.state || '';
    const country = p.country || '';

    if (housenumber && street) {
      const base = `${housenumber} ${street}`;
      if (city && state) return `${base}, ${city}, ${state}`;
      if (city) return `${base}, ${city}`;
      if (state) return `${base}, ${state}`;
      return base;
    }
    if (street && city && state) return `${street}, ${city}, ${state}`;
    if (street && state) return `${street}, ${state}`;
    if (city && state) return `${name && name !== city ? name + ', ' : ''}${city}, ${state}`;
    if (state && name) return `${name}, ${state}`;
    if (city) return city;
    if (state) return state;

    return name || '';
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
  };

  return (
    <section className="relative h-screen -mb-1 -mt-[120px]">
      {/* Background Image - USA Real Estate Home */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1920&q=80"
          alt="Beautiful American Family Home"
          fill
          className="object-cover"
          priority={false}
          quality={75}
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
        />

        {/* Premium Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center z-10">
        <div className="container-custom">
          <div className="max-w-6xl">
            {/* Main Heading - UpNest style font */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight text-white drop-shadow-2xl text-left">
              Sell Your Home With{' '}
              <span className="font-inter font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
                <span className="text-blue-400">Home</span>
                <span className="text-orange-500">Mine</span>
              </span>
            </h1>

            {/* Subtitle - Consistent left alignment */}
            <p className="text-base md:text-lg lg:text-xl mb-8 text-gray-200 font-light max-w-3xl drop-shadow-lg leading-relaxed text-left">
              {tabConfig.sell.subtitle}
            </p>

            {/* Search Bar with Tabs - Consistent left alignment */}
            <div className="max-w-4xl mb-20">
              {/* Seller Tab */}
              <div className="inline-flex gap-1 mb-0 bg-white/10 backdrop-blur-md p-1.5 rounded-t-2xl">
                <button
                  className="px-6 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-105"
                >
                  Sell Your Home
                </button>
              </div>

              {/* Search Input Container */}
              <div className="relative">
                <div className="bg-white rounded-b-3xl rounded-tr-3xl shadow-2xl overflow-hidden">
                  <div className="flex flex-col lg:flex-row items-stretch">
                    {/* Input Field */}
                    <div className="flex-1 p-1.5 flex items-center">
                      <input
                        type="text"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        placeholder="Enter the address you are selling"
                        className="flex-1 h-full px-4 py-3 text-gray-800 text-base placeholder:text-gray-400 focus:outline-none bg-transparent"
                      />
                      <button
                        onClick={detectCurrentLocation}
                        disabled={detectingLocation}
                        className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full hover:bg-blue-50 text-blue-600 transition-colors mr-1"
                        title="Use my current location"
                      >
                        {detectingLocation ? (
                          <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10" strokeWidth="2" className="opacity-25" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 12a8 8 0 018-8" className="opacity-75" />
                          </svg>
                        ) : (
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                            <circle cx="12" cy="10" r="3" />
                          </svg>
                        )}
                      </button>
                    </div>

                    {/* Divider - Hidden on mobile */}
                    <div className="hidden lg:block w-px bg-gray-200 my-2"></div>

                    {/* Button */}
                    <div className="p-1.5">
                      <Link href={`/sell?address=${encodeURIComponent(searchValue)}&type=sell`}>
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

                {/* Address Suggestions Dropdown */}
                {showSuggestions && addressSuggestions.length > 0 && (
                  <div className="absolute z-50 w-full mt-2 bg-white border-2 border-gray-200 rounded-2xl shadow-2xl max-h-80 overflow-y-auto">
                    {addressSuggestions.map((suggestion, index) => {
                      const label = formatPhotonLabel(suggestion);
                      return (
                        <button
                          key={index}
                          type="button"
                          onClick={() => handleAddressSelect(label)}
                          className="w-full text-left px-6 py-4 hover:bg-blue-50 transition-colors border-b border-gray-100 last:border-b-0 first:rounded-t-2xl last:rounded-b-2xl"
                        >
                          <div className="flex items-start gap-3">
                            <svg className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span className="text-base text-gray-700">{label}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Trust Indicators - Clean and Simple */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl">
              {[
                { icon: '✓', title: 'Verified Agents', desc: 'Pre-screened professionals' },
                { icon: '✓', title: 'No Upfront Fees', desc: 'Pay only when you close' },
                { icon: '✓', title: 'Free Service', desc: 'No cost to get matched' },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4 text-left">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-semibold text-lg text-white">{item.title}</div>
                    <div className="text-gray-300 text-sm">{item.desc}</div>
                  </div>
                </div>
              ))}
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