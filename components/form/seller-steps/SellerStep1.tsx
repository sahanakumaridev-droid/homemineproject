'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/Button';
import { z } from 'zod';

const sellerStep1Schema = z.object({
  propertyAddress: z.string().min(10, 'Please enter a complete address'),
});

type SellerStep1Data = z.infer<typeof sellerStep1Schema>;

interface SellerStep1Props {
  data: Partial<SellerStep1Data>;
  onNext: (data: SellerStep1Data) => void;
}

export const SellerStep1: React.FC<SellerStep1Props> = ({ data, onNext }) => {
  const [addressSuggestions, setAddressSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [inputValue, setInputValue] = useState(data.propertyAddress || '');

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SellerStep1Data>({
    resolver: zodResolver(sellerStep1Schema),
    defaultValues: data,
  });

  // Google Places Autocomplete
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).google) {
      const autocompleteService = new (window as any).google.maps.places.AutocompleteService();

      if (inputValue.length > 2) {
        autocompleteService.getPlacePredictions(
          {
            input: inputValue,
            types: ['address'],
            componentRestrictions: { country: 'us' },
          },
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (predictions: any, status: any) => {
            if (status === (window as any).google.maps.places.PlacesServiceStatus.OK && predictions) {
              setAddressSuggestions(predictions);
              setShowSuggestions(true);
            }
          }
        );
      } else {
        setAddressSuggestions([]);
        setShowSuggestions(false);
      }
    }
  }, [inputValue]);

  const handleAddressSelect = (address: string) => {
    setInputValue(address);
    setValue('propertyAddress', address);
    setShowSuggestions(false);
  };

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-8 animation-fade-in">
      <div>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-3">
          What's Your Property Address?
        </h2>
        <p className="text-lg text-neutral-600">
          Enter your home address to get started with your free valuation.
        </p>
      </div>

      <div className="relative">
        <label className="block text-sm font-semibold text-neutral-700 mb-2">
          <div className="flex items-center gap-2 mb-3">
            <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                clipRule="evenodd"
              />
            </svg>
            <span>Property Address</span>
          </div>
        </label>
        <input
          type="text"
          {...register('propertyAddress')}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="w-full px-4 py-4 text-lg border-2 border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
          placeholder="Start typing your address..."
        />

        {/* Address Suggestions Dropdown */}
        {showSuggestions && addressSuggestions.length > 0 && (
          <div className="absolute z-10 w-full mt-2 bg-white border-2 border-neutral-200 rounded-xl shadow-xl max-h-60 overflow-y-auto">
            {addressSuggestions.map((suggestion, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleAddressSelect(suggestion.description)}
                className="w-full text-left px-4 py-3 hover:bg-primary-50 transition-colors border-b border-neutral-100 last:border-b-0"
              >
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm text-neutral-700">{suggestion.description}</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {errors.propertyAddress && (
          <p className="mt-2 text-sm text-red-600">{errors.propertyAddress.message}</p>
        )}
      </div>

      <div className="flex justify-end">
        <Button type="submit" variant="primary" size="lg" className="min-w-[200px]">
          Continue
        </Button>
      </div>
    </form>
  );
};
