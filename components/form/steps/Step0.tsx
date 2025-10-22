'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

const step0Schema = z.object({
  zipCode: z.string()
    .min(3, 'Please enter at least 3 characters')
    .max(10, 'Postal code cannot exceed 10 characters')
    .regex(/^[A-Za-z0-9\s-]+$/, 'Please enter a valid postal/ZIP code'),
});

type Step0Data = z.infer<typeof step0Schema>;

interface Step0Props {
  data: Partial<Step0Data>;
  onNext: (data: Step0Data) => void;
}

export const Step0: React.FC<Step0Props> = ({ data, onNext }) => {
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<Step0Data>({
    resolver: zodResolver(step0Schema),
    defaultValues: data,
  });

  // Function to get postal/ZIP code from coordinates using a reverse geocoding API
  const getZipFromCoordinates = async (latitude: number, longitude: number) => {
    try {
      // Using OpenStreetMap Nominatim API (free, no API key needed)
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`
      );
      const data = await response.json();
      
      if (data.address && data.address.postcode) {
        // Return the full postal code (supports international formats)
        const postalCode = data.address.postcode.trim();
        // Limit to 10 characters to match our validation
        return postalCode.slice(0, 10);
      }
      return null;
    } catch (error) {
      console.error('Error fetching postal code:', error);
      return null;
    }
  };

  // Auto-detect location on component mount
  useEffect(() => {
    if (!data.zipCode) {
      handleAutoDetect();
    }
  }, []);

  const handleAutoDetect = () => {
    setIsLocating(true);
    setLocationError(null);

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          const postalCode = await getZipFromCoordinates(latitude, longitude);
          
          if (postalCode) {
            setValue('zipCode', postalCode);
            setLocationError(null);
          } else {
            setLocationError('Could not determine postal code from your location');
          }
          setIsLocating(false);
        },
        (error) => {
          console.error('Geolocation error:', error);
          setLocationError('Location access denied. Please enter your ZIP code manually.');
          setIsLocating(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      );
    } else {
      setLocationError('Geolocation is not supported by your browser');
      setIsLocating(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6 animation-fade-in">
      <div>
        <h2 className="text-2xl font-display font-bold text-neutral-900 mb-2">
          Where Are You Looking?
        </h2>
        <p className="text-neutral-600">
          Let's start by finding properties in your area. We'll auto-detect your location or you can enter your ZIP code.
        </p>
      </div>

      {/* Auto-detect location card */}
      <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 mt-1">
            <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-primary-900 mb-1">Auto-Detect Location</h3>
            <p className="text-sm text-primary-700 mb-3">
              We can automatically detect your location to find properties near you.
            </p>
            <button
              type="button"
              onClick={handleAutoDetect}
              disabled={isLocating}
              className="text-sm font-medium text-primary-600 hover:text-primary-700 underline disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLocating ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Detecting location...
                </span>
              ) : (
                'Use My Current Location'
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Error message */}
      {locationError && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <p className="text-sm text-amber-800">{locationError}</p>
          </div>
        </div>
      )}

      {/* Manual ZIP/Postal code input */}
      <div>
        <Input
          label="ZIP Code"
          type="text"
          maxLength={10}
          {...register('zipCode')}
          error={errors.zipCode?.message}
          placeholder="Enter your ZIP code"
          className="text-lg"
        />
        <p className="mt-2 text-xs text-neutral-500">
          We'll use this to find the best properties and professionals in your area.
        </p>
      </div>

      <div className="flex justify-end">
        <Button type="submit" variant="primary" size="lg">
          Next
        </Button>
      </div>
    </form>
  );
};
