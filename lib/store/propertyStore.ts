/**
 * Shared property/listing store.
 *
 * Carries the geocoded location picked on the home screen and the "home facts"
 * collected in the beycome-style step across client-side navigation, so the
 * downstream lead form can prefill address parts and submit exact coordinates.
 */
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { LocationResult } from '@/lib/places';

export type LotUnit = 'sqft' | 'acres';
export type ListingType = 'sale' | 'rent';

export interface PropertyState {
  location: LocationResult | null;

  listingType: ListingType;
  propertyType: string;
  beds: number;
  baths: number;
  halfBaths: number;
  livingAreaSqft: string;
  lotSize: string;
  lotUnit: LotUnit;

  setLocation: (loc: LocationResult | null) => void;
  setFacts: (facts: Partial<Omit<PropertyState, 'location' | 'setLocation' | 'setFacts' | 'reset'>>) => void;
  reset: () => void;
}

const initialFacts = {
  listingType: 'sale' as ListingType,
  propertyType: '',
  beds: 0,
  baths: 0,
  halfBaths: 0,
  livingAreaSqft: '',
  lotSize: '',
  lotUnit: 'sqft' as LotUnit,
};

export const usePropertyStore = create<PropertyState>()(
  persist(
    (set) => ({
      location: null,
      ...initialFacts,
      setLocation: (location) => set({ location }),
      setFacts: (facts) => set(facts),
      reset: () => set({ location: null, ...initialFacts }),
    }),
    {
      name: 'homemine-property',
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
