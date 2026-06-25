'use client';

import React from 'react';
import { SellForm } from '@/components/form/SellForm';

/**
 * Single-page seller flow (beycome-style submit-property page): one
 * unified form card — location, property type, price, and contact — with
 * one sticky sidebar (map + trust panel). The shared site header/footer are
 * provided by the layout, so the page reads as one continuous experience.
 */
export const SellFlow: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      {/* Page content sits above the decorative side art */}
      <div className="relative z-10">
        <SellForm />
      </div>
    </div>
  );
};

export default SellFlow;
