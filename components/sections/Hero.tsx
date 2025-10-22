'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sell' | 'buy'>('sell');
  const [searchValue, setSearchValue] = useState('');

  // Random USA locations for Buy tab
  const usaLocations = [
    'Santa Clara, CA',
    'Austin, TX',
    'Miami, FL',
    'Seattle, WA',
    'Denver, CO',
    'Boston, MA',
    'Portland, OR',
    'Phoenix, AZ',
    'Chicago, IL',
    'New York, NY',
    'Los Angeles, CA',
    'San Diego, CA',
    'Dallas, TX',
    'Atlanta, GA',
    'Nashville, TN',
  ];

  const getRandomLocation = () => {
    return usaLocations[Math.floor(Math.random() * usaLocations.length)];
  };



  // Auto-detect user location
  useEffect(() => {
    const getLocationByIP = async () => {
      try {
        // Use IP-based geolocation as primary method (no permission needed)
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        console.log('IP Location data:', data);
        if (data.city && data.region_code) {
          const locationString = `${data.city}, ${data.region_code}`;
          console.log('Setting location:', locationString);
          setSearchValue(locationString);
        }
      } catch (error) {
        console.error('Could not fetch location by IP:', error);
      }
    };

    // Start with IP-based location immediately
    getLocationByIP();
  }, []);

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
          <div className="max-w-5xl">
            {/* Main Heading - Always the same */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight text-white drop-shadow-2xl">
              Find Your Perfect Home with{' '}
              <span className="inline-flex items-baseline gap-2">
                <span className="text-primary-400">Home</span>
                <span className="text-accent-500">Mine</span>
              </span>
            </h1>

            {/* Subtitle - Dynamic based on active tab */}
            <p className="text-lg md:text-xl lg:text-2xl mb-12 text-gray-200 font-light max-w-3xl drop-shadow-lg leading-relaxed transition-all duration-300">
              {tabConfig[activeTab].subtitle}
            </p>

            {/* Search Bar with Tabs - Modern Design */}
            <div className="max-w-4xl mb-20">
              {/* Tabs Container */}
              <div className="inline-flex gap-2 mb-0 bg-white/10 backdrop-blur-md p-2 rounded-t-3xl">
                <button
                  onClick={() => setActiveTab('sell')}
                  className={`px-12 py-4 rounded-2xl font-bold text-base transition-all duration-300 ${activeTab === 'sell'
                    ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-xl scale-105'
                    : 'bg-transparent text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                >
                  Sell
                </button>
                <button
                  onClick={() => setActiveTab('buy')}
                  className={`px-12 py-4 rounded-2xl font-bold text-base transition-all duration-300 ${activeTab === 'buy'
                    ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-xl scale-105'
                    : 'bg-transparent text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                >
                  Buy
                </button>
              </div>

              {/* Search Input Container - Sleek Modern Design */}
              <div className="bg-white rounded-b-3xl rounded-tr-3xl shadow-2xl overflow-hidden">
                <div className="flex flex-col lg:flex-row items-stretch">
                  {/* Input Field */}
                  <div className="flex-1 p-2">
                    <input
                      type="text"
                      value={searchValue}
                      onChange={(e) => setSearchValue(e.target.value)}
                      placeholder={
                        activeTab === 'sell'
                          ? 'Enter the address you are selling'
                          : 'Enter location to search homes'
                      }
                      className="w-full h-full px-8 py-6 text-gray-800 text-lg placeholder:text-gray-400 focus:outline-none bg-transparent"
                    />
                  </div>

                  {/* Divider - Hidden on mobile */}
                  <div className="hidden lg:block w-px bg-gray-200 my-4"></div>

                  {/* Button */}
                  <div className="p-2">
                    <Link href={tabConfig[activeTab].buttonLink}>
                      <button className="group relative w-full h-full px-12 py-6 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-orange-500/50 transform hover:scale-105 transition-all duration-300 whitespace-nowrap">
                        <span className="flex items-center justify-center gap-3">
                          <span>Find Your Match</span>
                          <svg
                            className="w-6 h-6 group-hover:translate-x-1 transition-transform"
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
            </div>

            {/* Stats with Premium Glass Design */}
            <div className="grid grid-cols-3 gap-4 md:gap-6 max-w-3xl">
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
