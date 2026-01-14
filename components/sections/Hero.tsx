'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sell' | 'buy' | 'both'>('sell'); // Default to 'sell' - Sell button highlighted first
  const [searchValue, setSearchValue] = useState('');
  const [addressSuggestions, setAddressSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);

  // Enhanced location detection - MAXIMUM ACCURACY
  useEffect(() => {
    const getAccurateLocation = async () => {
      try {
        console.log('🌍 Starting high-accuracy location detection...');
        
        // Method 1: High-precision GPS location with multiple attempts
        if (navigator.geolocation) {
          console.log('📍 Requesting high-accuracy GPS location...');
          
          // Try high accuracy first
          const tryGPS = (options: PositionOptions) => {
            return new Promise<GeolocationPosition>((resolve, reject) => {
              navigator.geolocation.getCurrentPosition(resolve, reject, options);
            });
          };

          // Multiple GPS attempts with different accuracy settings
          const gpsAttempts = [
            // Ultra high accuracy
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
            // High accuracy with longer timeout
            { enableHighAccuracy: true, timeout: 30000, maximumAge: 60000 },
            // Medium accuracy fallback
            { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
          ];

          for (const options of gpsAttempts) {
            try {
              console.log(`🎯 GPS attempt with accuracy: ${options.enableHighAccuracy ? 'HIGH' : 'MEDIUM'}`);
              const position = await tryGPS(options);
              const { latitude, longitude, accuracy } = position.coords;
              
              console.log(`✅ GPS Success: ${latitude}, ${longitude} (accuracy: ${accuracy}m)`);
              
              // Only proceed if accuracy is reasonable (less than 1000m for high accuracy, less than 5000m for medium)
              const maxAccuracy = options.enableHighAccuracy ? 1000 : 5000;
              if (accuracy && accuracy <= maxAccuracy) {
                console.log(`🎯 Good accuracy (${accuracy}m), proceeding with geocoding`);
                await processGPSLocation(latitude, longitude);
                return;
              } else {
                console.log(`⚠️ Poor accuracy (${accuracy}m), trying next method`);
                continue;
              }
            } catch (error: any) {
              console.log(`❌ GPS attempt failed: ${error.message}`);
              continue;
            }
          }
          
          console.log('❌ All GPS attempts failed, using IP fallback');
          fallbackToIPLocation();
        } else {
          console.log('❌ Geolocation not supported, using IP fallback');
          fallbackToIPLocation();
        }
      } catch (error) {
        console.error('❌ Location detection error:', error);
        fallbackToIPLocation();
      }
    };

    const processGPSLocation = async (latitude: number, longitude: number) => {
      // Wait for Google Maps to load with retries
      let retries = 0;
      const maxRetries = 10;
      
      while (retries < maxRetries) {
        if (typeof window !== 'undefined' && (window as any).google?.maps) {
          try {
            console.log('🗺️ Using Google Maps Geocoder for precise location');
            const geocoder = new (window as any).google.maps.Geocoder();
            const latlng = new (window as any).google.maps.LatLng(latitude, longitude);
            
            // Use promise wrapper for better control
            const geocodeResult = await new Promise((resolve, reject) => {
              geocoder.geocode({ 
                location: latlng,
                region: 'US' // Bias results towards US
              }, (results: any, status: any) => {
                if (status === 'OK') {
                  resolve(results);
                } else {
                  reject(new Error(`Geocoding failed: ${status}`));
                }
              });
            });

            const results = geocodeResult as any[];
            if (results && results.length > 0) {
              // Find the most specific US address
              for (const result of results) {
                const components = result.address_components;
                let city = '';
                let state = '';
                let country = '';
                let neighborhood = '';
                
                components.forEach((component: any) => {
                  const types = component.types;
                  
                  // Get neighborhood for more precision
                  if (types.includes('neighborhood')) {
                    neighborhood = component.long_name;
                  }
                  
                  // Get city (try multiple types for best match)
                  if (types.includes('locality')) {
                    city = component.long_name;
                  } else if (types.includes('sublocality_level_1') && !city) {
                    city = component.long_name;
                  } else if (types.includes('administrative_area_level_3') && !city) {
                    city = component.long_name;
                  } else if (types.includes('administrative_area_level_2') && !city) {
                    city = component.long_name;
                  }
                  
                  // Get state
                  if (types.includes('administrative_area_level_1')) {
                    state = component.short_name;
                  }
                  
                  // Get country
                  if (types.includes('country')) {
                    country = component.short_name;
                  }
                });
                
                // Only use US locations
                if (country === 'US' && city && state) {
                  // Use neighborhood if available for more precision
                  const locationString = neighborhood && neighborhood !== city 
                    ? `${neighborhood}, ${city}, ${state}` 
                    : `${city}, ${state}`;
                  
                  console.log(`🎯 PRECISE US location found: ${locationString}`);
                  setSearchValue(locationString);
                  return;
                } else if (country !== 'US') {
                  console.log(`🌍 Non-US location detected (${country}), using US fallback`);
                  break;
                }
              }
            }
            
            // If no good result, try Places API
            console.log('⚠️ Geocoding didn\'t return good results, trying Places API');
            await tryPlacesAPI(latitude, longitude);
            return;
            
          } catch (error) {
            console.error('❌ Google Geocoder error:', error);
            await tryPlacesAPI(latitude, longitude);
            return;
          }
        } else {
          // Wait for Google Maps to load
          console.log(`⏳ Waiting for Google Maps to load... (attempt ${retries + 1})`);
          await new Promise(resolve => setTimeout(resolve, 500));
          retries++;
        }
      }
      
      // If Google Maps never loaded, use IP fallback
      console.log('❌ Google Maps failed to load, using IP fallback');
      fallbackToIPLocation();
    };

    const tryPlacesAPI = async (lat: number, lng: number) => {
      try {
        if (typeof window !== 'undefined' && (window as any).google?.maps?.places) {
          console.log('🏢 Trying Places API for location details');
          const service = new (window as any).google.maps.places.PlacesService(document.createElement('div'));
          
          // Search for nearby places to get more context - don't mix types
          const request = {
            location: new (window as any).google.maps.LatLng(lat, lng),
            radius: 500, // Smaller radius for more precision
            type: 'locality' // Single type, not array to avoid mixing error
          };
          
          service.nearbySearch(request, (results: any, status: any) => {
            if (status === (window as any).google.maps.places.PlacesServiceStatus.OK && results.length > 0) {
              // Find the most relevant place
              const place = results.find((p: any) => 
                p.types.includes('locality') || 
                p.types.includes('sublocality') ||
                p.types.includes('neighborhood')
              ) || results[0];
              
              console.log(`🏙️ Places API result: ${place.name}`);
              setSearchValue(place.name);
            } else {
              console.log('❌ Places API failed, using IP fallback');
              fallbackToIPLocation();
            }
          });
        } else {
          fallbackToIPLocation();
        }
      } catch (error) {
        console.error('Places API error:', error);
        fallbackToIPLocation();
      }
    };

    const fallbackToIPLocation = async () => {
      try {
        console.log('🌐 Using enhanced IP-based location detection...');
        
        // Enhanced IP geolocation services with better accuracy
        const services = [
          {
            name: 'ipapi.co (Premium)',
            url: 'https://ipapi.co/json/',
            parser: (data: any) => {
              if (data.country_code === 'US' && data.city && data.region_code) {
                // Include more details if available
                const parts = [data.city, data.region_code];
                if (data.postal && data.postal.length === 5) {
                  // Add ZIP if it looks valid
                  return `${parts.join(', ')} ${data.postal}`;
                }
                return parts.join(', ');
              }
              return null;
            }
          },
          {
            name: 'ipinfo.io',
            url: 'https://ipinfo.io/json',
            parser: (data: any) => {
              if (data.country === 'US' && data.city && data.region) {
                const parts = [data.city, data.region];
                if (data.postal && data.postal.length === 5) {
                  return `${parts.join(', ')} ${data.postal}`;
                }
                return parts.join(', ');
              }
              return null;
            }
          }
        ];

        for (const service of services) {
          try {
            console.log(`🔄 Trying ${service.name}...`);
            const response = await fetch(service.url);
            const data = await response.json();
            const location = service.parser(data);
            
            if (location) {
              console.log(`✅ Accurate IP location from ${service.name}: ${location}`);
              setSearchValue(location);
              return;
            }
          } catch (error) {
            console.log(`❌ ${service.name} failed:`, error);
            continue;
          }
        }
        
        // Final fallback to major US cities based on common locations
        const fallbackCities = [
          'New York, NY',
          'Los Angeles, CA', 
          'Chicago, IL',
          'Houston, TX',
          'Phoenix, AZ',
          'Philadelphia, PA',
          'San Antonio, TX',
          'San Diego, CA',
          'Dallas, TX',
          'San Jose, CA'
        ];
        
        const randomCity = fallbackCities[Math.floor(Math.random() * fallbackCities.length)];
        console.log(`🏙️ Using random major US city: ${randomCity}`);
        setSearchValue(randomCity);
        
      } catch (error) {
        console.error('❌ IP location fallback failed:', error);
        setSearchValue('Miami, FL'); // Final fallback
      }
    };

    // Run location detection for Buy and Sell & Buy tabs - FULLY AUTOMATIC
    const shouldDetectLocation = activeTab === 'buy' || activeTab === 'both';
    
    if (shouldDetectLocation) {
      // Start location detection immediately - no delay, fully automatic
      setIsDetectingLocation(true);
      getAccurateLocation().finally(() => setIsDetectingLocation(false));
    } else {
      // For Sell tab, clear the search value (user needs to enter their property address)
      setSearchValue('');
      setIsDetectingLocation(false);
    }
  }, [activeTab]);

  // Also run location detection immediately when component mounts if on Buy tab
  useEffect(() => {
    // Immediate location detection on page load for Buy/Both tabs
    if (activeTab === 'buy' || activeTab === 'both') {
      setIsDetectingLocation(true);
      
      const getAccurateLocation = async () => {
        try {
          console.log('🌍 AUTO-DETECTING location on page load...');
          
          // Method 1: High-precision GPS location with multiple attempts
          if (navigator.geolocation) {
            console.log('📍 Requesting high-accuracy GPS location...');
            
            // Try high accuracy first
            const tryGPS = (options: PositionOptions) => {
              return new Promise<GeolocationPosition>((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject, options);
              });
            };

            // Multiple GPS attempts with different accuracy settings
            const gpsAttempts = [
              // Ultra high accuracy
              { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
              // High accuracy with longer timeout
              { enableHighAccuracy: true, timeout: 30000, maximumAge: 60000 },
              // Medium accuracy fallback
              { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
            ];

            for (const options of gpsAttempts) {
              try {
                console.log(`🎯 GPS attempt with accuracy: ${options.enableHighAccuracy ? 'HIGH' : 'MEDIUM'}`);
                const position = await tryGPS(options);
                const { latitude, longitude, accuracy } = position.coords;
                
                console.log(`✅ GPS Success: ${latitude}, ${longitude} (accuracy: ${accuracy}m)`);
                
                // Only proceed if accuracy is reasonable (less than 1000m for high accuracy, less than 5000m for medium)
                const maxAccuracy = options.enableHighAccuracy ? 1000 : 5000;
                if (accuracy && accuracy <= maxAccuracy) {
                  console.log(`🎯 Good accuracy (${accuracy}m), proceeding with geocoding`);
                  await processGPSLocationImmediate(latitude, longitude);
                  return;
                } else {
                  console.log(`⚠️ Poor accuracy (${accuracy}m), trying next method`);
                  continue;
                }
              } catch (error: any) {
                console.log(`❌ GPS attempt failed: ${error.message}`);
                continue;
              }
            }
            
            console.log('❌ All GPS attempts failed, using IP fallback');
            fallbackToIPLocationImmediate();
          } else {
            console.log('❌ Geolocation not supported, using IP fallback');
            fallbackToIPLocationImmediate();
          }
        } catch (error) {
          console.error('❌ Location detection error:', error);
          fallbackToIPLocationImmediate();
        }
      };

      const processGPSLocationImmediate = async (latitude: number, longitude: number) => {
        // Try immediate geocoding if Google Maps is available
        if (typeof window !== 'undefined' && (window as any).google?.maps) {
          try {
            console.log('🗺️ Using Google Maps Geocoder for precise location');
            const geocoder = new (window as any).google.maps.Geocoder();
            const latlng = new (window as any).google.maps.LatLng(latitude, longitude);
            
            // Use promise wrapper for better control
            const geocodeResult = await new Promise((resolve, reject) => {
              geocoder.geocode({ 
                location: latlng,
                region: 'US' // Bias results towards US
              }, (results: any, status: any) => {
                if (status === 'OK') {
                  resolve(results);
                } else {
                  reject(new Error(`Geocoding failed: ${status}`));
                }
              });
            });

            const results = geocodeResult as any[];
            if (results && results.length > 0) {
              // Find the most specific US address
              for (const result of results) {
                const components = result.address_components;
                let city = '';
                let state = '';
                let country = '';
                let neighborhood = '';
                
                components.forEach((component: any) => {
                  const types = component.types;
                  
                  // Get neighborhood for more precision
                  if (types.includes('neighborhood')) {
                    neighborhood = component.long_name;
                  }
                  
                  // Get city (try multiple types for best match)
                  if (types.includes('locality')) {
                    city = component.long_name;
                  } else if (types.includes('sublocality_level_1') && !city) {
                    city = component.long_name;
                  } else if (types.includes('administrative_area_level_3') && !city) {
                    city = component.long_name;
                  } else if (types.includes('administrative_area_level_2') && !city) {
                    city = component.long_name;
                  }
                  
                  // Get state
                  if (types.includes('administrative_area_level_1')) {
                    state = component.short_name;
                  }
                  
                  // Get country
                  if (types.includes('country')) {
                    country = component.short_name;
                  }
                });
                
                // Only use US locations
                if (country === 'US' && city && state) {
                  // Use neighborhood if available for more precision
                  const locationString = neighborhood && neighborhood !== city 
                    ? `${neighborhood}, ${city}, ${state}` 
                    : `${city}, ${state}`;
                  
                  console.log(`🎯 PRECISE US location found: ${locationString}`);
                  setSearchValue(locationString);
                  return;
                } else if (country !== 'US') {
                  console.log(`🌍 Non-US location detected (${country}), using US fallback`);
                  break;
                }
              }
            }
          } catch (error) {
            console.error('❌ Google Geocoder error:', error);
          }
        }
        
        // If geocoding fails, use IP fallback
        fallbackToIPLocationImmediate();
      };

      const fallbackToIPLocationImmediate = async () => {
        try {
          console.log('🌐 Using enhanced IP-based location detection...');
          
          // Enhanced IP geolocation services with better accuracy
          const services = [
            {
              name: 'ipapi.co (Premium)',
              url: 'https://ipapi.co/json/',
              parser: (data: any) => {
                if (data.country_code === 'US' && data.city && data.region_code) {
                  // Include more details if available
                  const parts = [data.city, data.region_code];
                  if (data.postal && data.postal.length === 5) {
                    // Add ZIP if it looks valid
                    return `${parts.join(', ')} ${data.postal}`;
                  }
                  return parts.join(', ');
                }
                return null;
              }
            },
            {
              name: 'ipinfo.io',
              url: 'https://ipinfo.io/json',
              parser: (data: any) => {
                if (data.country === 'US' && data.city && data.region) {
                  const parts = [data.city, data.region];
                  if (data.postal && data.postal.length === 5) {
                    return `${parts.join(', ')} ${data.postal}`;
                  }
                  return parts.join(', ');
                }
                return null;
              }
            }
          ];

          for (const service of services) {
            try {
              console.log(`🔄 Trying ${service.name}...`);
              const response = await fetch(service.url);
              const data = await response.json();
              const location = service.parser(data);
              
              if (location) {
                console.log(`✅ Accurate IP location from ${service.name}: ${location}`);
                setSearchValue(location);
                return;
              }
            } catch (error) {
              console.log(`❌ ${service.name} failed:`, error);
              continue;
            }
          }
          
          // Final fallback - use IP-based location or empty
          console.log('❌ All location services failed, leaving empty for user input');
          setSearchValue(''); // Don't hardcode, let user enter their location
          
        } catch (error) {
          console.error('❌ IP location fallback failed:', error);
          setSearchValue(''); // Don't hardcode, let user enter their location
        }
      };

      // Start location detection immediately
      getAccurateLocation().finally(() => setIsDetectingLocation(false));
    }
  }, []); // Empty dependency array - runs only once on mount

  // Google Places Autocomplete for Sell tab - Supports addresses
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
        
        if (searchValue.length > 2) {
          // Search for addresses only - don't mix types to avoid API error
          const searchOptions: any = {
            input: searchValue,
            types: ['address'], // Only addresses, not mixed with geocode
            componentRestrictions: { country: 'us' } // US addresses only
          };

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
    <section className="relative h-screen overflow-hidden -mb-1 -mt-[120px]">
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
              Find Your Perfect Home with{' '}
              <span className="font-inter font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
                <span className="text-blue-400">Home</span>
                <span className="text-orange-500">Mine</span>
              </span>
            </h1>

            {/* Subtitle - Consistent left alignment */}
            <p className="text-base md:text-lg lg:text-xl mb-8 text-gray-200 font-light max-w-3xl drop-shadow-lg leading-relaxed text-left">
              {tabConfig[activeTab].subtitle}
            </p>

            {/* Search Bar with Tabs - Consistent left alignment */}
            <div className="max-w-4xl mb-20">
              {/* Tabs Container - Smaller size */}
              <div className="inline-flex gap-1 mb-0 bg-white/10 backdrop-blur-md p-1.5 rounded-t-2xl">
                <button
                  onClick={() => setActiveTab('sell')}
                  className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${activeTab === 'sell'
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-105'
                    : 'bg-transparent text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                >
                  Sell
                </button>
                <button
                  onClick={() => setActiveTab('buy')}
                  className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${activeTab === 'buy'
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-105'
                    : 'bg-transparent text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                >
                  Buy
                </button>
                <button
                  onClick={() => setActiveTab('both')}
                  className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 whitespace-nowrap ${activeTab === 'both'
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-105'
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
                            : isDetectingLocation
                            ? 'Detecting your location...'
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
                          <span className="text-base text-gray-700">{suggestion.description}</span>
                        </div>
                      </button>
                    ))}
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